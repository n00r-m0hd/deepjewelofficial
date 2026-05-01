from django.shortcuts import render,redirect
from rest_framework.views import APIView
from rest_framework.response import Response
from rest_framework import status
from .models import ContactForm, Locations, Slider, Product, AboutUs, Locations
from rest_framework.parsers import MultiPartParser, FormParser
from .serializers import ContactFormSerializer, SliderSerializer, ProductSerializer, AboutUsSerializer, LocationsSerializer
from django.contrib.auth.models import User
from django.contrib.auth import authenticate, login, logout
from django.contrib.auth.decorators import login_required
from django.contrib import messages
from django.views.decorators.csrf import csrf_exempt
from django.http import JsonResponse
import json

# Create your views here.
class ContactFormAPIView(APIView):
    # @login_required
    def post(self, request):
        serializer = ContactFormSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(
                {"message": "Form submitted successfully", "data": serializer.data},
                status=status.HTTP_201_CREATED
            )
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

    def get(self, request):
        queryset = ContactForm.objects.all().order_by('-created_at')
        serializer = ContactFormSerializer(queryset, many=True)
        return Response(serializer.data, status=status.HTTP_200_OK)
    

class SliderAPIView(APIView):

    def get(self, request):
        sliders = Slider.objects.filter(is_active=True).order_by('-id')
        serializer = SliderSerializer(
            sliders,
            many=True,
            context={'request': request}
        )
        return Response(serializer.data, status=status.HTTP_200_OK)


class ProductAPIView(APIView):

    def get(self, request):
        products = Product.objects.all().order_by('-id')
        collection = request.query_params.get('collection')
        if collection:
            products = products.filter(collection=collection)
        serializer = ProductSerializer(
            products,
            many=True,
            context={'request': request}  
        )

        return Response(serializer.data, status=status.HTTP_200_OK)
    
class AboutUsAPIView(APIView):

    def get(self, request):
        about_us = AboutUs.objects.filter(is_active=True).order_by('-id')
        about_choice = request.query_params.get('about_choice')
        if about_choice:
            about_us = about_us.filter(about_choice=about_choice)
        serializer = AboutUsSerializer(
            about_us,
            many=True,
            context={'request': request}  
        )

        return Response(serializer.data, status=status.HTTP_200_OK)
    
class LocationsAPIView(APIView):

    def get(self, request):
        locations = Locations.objects.filter(is_active=True).order_by('-id')
        serializer = LocationsSerializer(
            locations,
            many=True,
            context={'request': request}  
        )
        return Response(serializer.data, status=status.HTTP_200_OK)



@csrf_exempt
def register_api(request):
    if request.method == "POST":
        data = json.loads(request.body)

        username = data.get("username")
        password = data.get("password")
        email = data.get("email")

        if User.objects.filter(username=username).exists():
            return JsonResponse({"error": "Username exists"}, status=400)

        User.objects.create_user(
            username=username,
            password=password,
            email=email
        )

        return JsonResponse({"message": "Registered successfully"})
    return JsonResponse({"error": "Invalid request"}, status=400)
@csrf_exempt
def login_api(request):
    if request.method == "POST":
        data = json.loads(request.body)

        user = authenticate(
            username=data.get("username"),
            password=data.get("password")
        )

        if user is None:
            return JsonResponse({"error": "Invalid credentials"}, status=401)

        login(request, user)  # 🔥 SESSION CREATE

        return JsonResponse({
            "message": "Login successful",
            "session_id": request.session.session_key
        })
    return JsonResponse({"error": "Invalid request"}, status=400)

def logout_api(request):
    logout(request)
    return JsonResponse({"message": "Logged out"})
