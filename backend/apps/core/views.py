from rest_framework import generics, viewsets, permissions, status
from rest_framework.decorators import action
from rest_framework.response import Response
from rest_framework.views import APIView
from django.contrib.auth import get_user_model
from .serializers import UserSerializer, RegisterSerializer, ActivationCodeSerializer, CustomTokenObtainPairSerializer
from .models import ActivationCode
from rest_framework_simplejwt.views import TokenObtainPairView

User = get_user_model()

class CustomTokenObtainPairView(TokenObtainPairView):
    serializer_class = CustomTokenObtainPairSerializer

class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    permission_classes = (permissions.AllowAny,)
    serializer_class = RegisterSerializer

class UserViewSet(viewsets.ModelViewSet):
    queryset = User.objects.all()
    serializer_class = UserSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_permissions(self):
        if self.action == 'me':
            return [permissions.IsAuthenticated()]
        return super().get_permissions()

    def get_queryset(self):
        user = self.request.user
        if user.role in ['ADMIN', 'TENANT_ADMIN', 'INSTRUCTOR']:
            return User.objects.all()
        return User.objects.filter(id=user.id)

    @action(detail=False, methods=['get'])
    def me(self, request):
        serializer = self.get_serializer(request.user)
        return Response(serializer.data)

class ActivationCodeView(APIView):
    permission_classes = (permissions.AllowAny,)

    def post(self, request):
        code_str = request.data.get('code')
        try:
            code = ActivationCode.objects.get(code=code_str)
            if code.is_valid():
                return Response({
                    "valid": True, 
                    "tenant": code.tenant.name,
                    "expires_at": code.expires_at
                })
            return Response({"valid": False, "error": "Expired or used"}, status=status.HTTP_400_BAD_REQUEST)
        except ActivationCode.DoesNotExist:
            return Response({"valid": False, "error": "Invalid code"}, status=status.HTTP_404_NOT_FOUND)

import os
import mimetypes
from django.http import StreamingHttpResponse, HttpResponse
from django.conf import settings
from wsgiref.util import FileWrapper

def stream_video(request, path):
    """
    Custom view to stream video files with Range header support.
    Required for seeking in HTML5 video player.
    """
    file_path = os.path.join(settings.MEDIA_ROOT, path)
    
    if not os.path.exists(file_path):
        return HttpResponse("File not found", status=404)

    content_type, _ = mimetypes.guess_type(file_path)
    content_type = content_type or 'application/octet-stream'

    file_size = os.path.getsize(file_path)
    range_header = request.META.get('HTTP_RANGE', '').strip()
    
    if range_header:
        range_match = range_header.replace('bytes=', '').split('-')
        first_byte = int(range_match[0]) if range_match[0] else 0
        last_byte = int(range_match[1]) if range_match[1] else file_size - 1
        
        if last_byte >= file_size:
            last_byte = file_size - 1
            
        length = last_byte - first_byte + 1
        
        def file_iterator(file_path, offset=0, length=None, chunk_size=8192):
            with open(file_path, 'rb') as f:
                f.seek(offset)
                remaining = length
                while remaining > 0:
                    data = f.read(min(chunk_size, remaining))
                    if not data:
                        break
                    remaining -= len(data)
                    yield data

        response = StreamingHttpResponse(
            file_iterator(file_path, offset=first_byte, length=length), 
            status=206, 
            content_type=content_type
        )
        response['Content-Range'] = f'bytes {first_byte}-{last_byte}/{file_size}'
        response['Content-Length'] = str(length)
        response['Accept-Ranges'] = 'bytes'
    else:
        response = StreamingHttpResponse(FileWrapper(open(file_path, 'rb')), content_type=content_type)
        response['Content-Length'] = str(file_size)
        response['Accept-Ranges'] = 'bytes'

    return response
