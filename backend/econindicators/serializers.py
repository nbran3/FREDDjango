from rest_framework import serializers
from .models import EconIndicators

class EconIndicatorsSerializer(serializers.ModelSerializer):
    class Meta:
        model = EconIndicators
        fields = '__all__'
