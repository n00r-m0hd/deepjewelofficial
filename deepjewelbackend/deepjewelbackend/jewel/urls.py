from django.urls import path
from .views import ContactFormAPIView, SliderAPIView, ProductAPIView
from . import views

urlpatterns = [
    path('jewel/', ContactFormAPIView.as_view(), name='jewel-form'),
    path('sliders/', SliderAPIView.as_view(), name='slider-list'),
    path('products/', ProductAPIView.as_view(), name='product-list'),
    path('about-us/', views.AboutUsAPIView.as_view(), name='about-us'),
    path('locations/', views.LocationsAPIView.as_view(), name='locations'),
    path('register/', views.register_api, name='register'),
    path('login/', views.login_api, name='login'),
    path('logout/', views.logout_api, name='logout'),
]