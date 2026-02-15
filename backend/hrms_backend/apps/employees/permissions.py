from rest_framework.permissions import BasePermission

class IsAdminOrHR(BasePermission):
    def has_permission(self, request, view):
        return request.user.role in ['admin', 'hr']


class IsOwnerOrAdminHR(BasePermission):
    def has_object_permission(self, request, view, obj):
        # Admin or HR can access everything
        if request.user.role in ['admin', 'hr']:
            return True

        # Employee can only access their own record
        return obj.user == request.user
