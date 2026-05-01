import re
from rest_framework import serializers
from .models import ContactForm, Slider, Product, AboutUs, Locations


class ContactFormSerializer(serializers.ModelSerializer):

    class Meta:
        model = ContactForm

        fields = '__all__'


    # ✅ Email validation (extra safety)
    def validate_email(self, value):
        value = value.lower().strip()
        if ContactForm.objects.filter(email=value).exists():
            raise serializers.ValidationError("This email has already been used.")
        return value

    # ✅ Mobile number validation (India example)
    def validate_phone(self, value):
        value = value.strip()

        # Allow only digits
        if not value.isdigit():
            raise serializers.ValidationError("Phone number must contain only digits.")

        # Length check (10 digits)
        if len(value) != 10:
            raise serializers.ValidationError("Phone number must be exactly 10 digits.")

        # Optional: starting digit check (6–9)
        if value[0] not in ['6', '7', '8', '9']:
            raise serializers.ValidationError("Enter a valid Indian mobile number.")

        return value

    # ✅ Cross-field validation (optional but useful)
    def validate(self, attrs):
        if len(attrs.get("message", "")) < 10:
            raise serializers.ValidationError({
                "message": "Message must be at least 10 characters long."
            })
        return attrs


class SliderSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()

    class Meta:
        model = Slider
        fields = '__all__'

    def get_image(self, obj):
        request = self.context.get('request')
        if obj.image:
            return request.build_absolute_uri(obj.image.url)
        return None

class ProductSerializer(serializers.ModelSerializer):
    image = serializers.SerializerMethodField()

    class Meta:
        model = Product
        fields = '__all__'

    def get_image(self, obj):
        request = self.context.get('request')
        if obj.image:
            return request.build_absolute_uri(obj.image.url)
        return None

class AboutUsSerializer(serializers.ModelSerializer):
    image = serializers.ImageField(required=True)
    image_url = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = AboutUs
        fields = '__all__'

    def get_image_url(self, obj):
        request = self.context.get('request')
        if obj.image and request:
            return request.build_absolute_uri(obj.image.url)
        return None
    
    
class LocationsSerializer(serializers.ModelSerializer):
    image = serializers.ImageField(required=True)
    image_url = serializers.SerializerMethodField(read_only=True)

    class Meta:
        model = Locations
        fields = '__all__'

    def get_image_url(self, obj):
        request = self.context.get('request')
        if obj.image and request:
            return request.build_absolute_uri(obj.image.url)
        return None