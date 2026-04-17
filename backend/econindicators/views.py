from django.shortcuts import render
from rest_framework import generics
from .models import EconIndicators
from .serializers import EconIndicatorsSerializer

class EconIndicatorsList(generics.ListCreateAPIView):
    queryset = EconIndicators.objects.all()
    serializer_class = EconIndicatorsSerializer
