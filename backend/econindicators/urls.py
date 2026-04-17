from django.urls import path
from .views import EconIndicatorsList

urlpatterns = [
    path('econindicators/', EconIndicatorsList.as_view(), name='econindicators'),]