from rest_framework.viewsets import ModelViewSet
from rest_framework.permissions import IsAuthenticated
from django_filters.rest_framework import DjangoFilterBackend
from rest_framework.filters import SearchFilter
from rest_framework.decorators import action
from rest_framework.response import Response
from django.db.models import Sum, Avg, Max, Min

from .models import Employee
from .serializers import EmployeeSerializer
from .permissions import IsAdminOrHR, IsOwnerOrAdminHR


class EmployeeViewSet(ModelViewSet):
    queryset = Employee.objects.all()
    serializer_class = EmployeeSerializer

    filter_backends = [DjangoFilterBackend, SearchFilter]
    filterset_fields = ['department']
    search_fields = ['designation', 'user__username']

    def get_permissions(self):
        if self.action in ['create', 'destroy']:
            permission_classes = [IsAdminOrHR]
        elif self.action in ['update', 'partial_update', 'retrieve']:
            permission_classes = [IsOwnerOrAdminHR]
        else:
            permission_classes = [IsAuthenticated]

        return [permission() for permission in permission_classes]

    @action(detail=False, methods=['get'])
    def salary_stats(self, request):
        stats = Employee.objects.aggregate(
            total_salary=Sum('salary'),
            avg_salary=Avg('salary'),
            max_salary=Max('salary'),
            min_salary=Min('salary'),
        )
        return Response(stats)
