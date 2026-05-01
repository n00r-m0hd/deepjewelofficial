from django.db import models

# Create your models here.
class ContactForm(models.Model):
    full_name = models.CharField(max_length=255)
    email = models.EmailField(max_length=255)
    phone = models.CharField(max_length=20)
    message = models.TextField()
    address = models.TextField()

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.full_name} - {self.email}"

class Slider(models.Model):
    title = models.CharField(max_length=255)
    subtitle = models.CharField(max_length=255, blank=True)
    image = models.ImageField(upload_to='sliders/')
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title
    

COLLECTION_CHOICES = [
    ('sliders', 'Sliders'),
    ('bestsellers', 'Bestsellers'),
    ('discover', 'Discover Our Collections'),
    ('featured', 'Featured Collections'),
    ('art_of_timeless_beauty', 'Art of Timeless Beauty'),
]

class Product(models.Model):
    name = models.CharField(max_length=255)
    description = models.TextField(blank=True)
    collection = models.CharField(max_length=50, choices=COLLECTION_CHOICES)
    
    price = models.DecimalField(max_digits=10, decimal_places=2)
    original_price = models.DecimalField(max_digits=10, decimal_places=2, default=0)
    discount_price = models.DecimalField(max_digits=10, decimal_places=2, blank=True, null=True)
    quantity = models.PositiveIntegerField(default=1)
    
    image = models.ImageField(upload_to='products/')
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def save(self, *args, **kwargs):
        # Automatically calculate save percentage if discount_price exists
        if self.discount_price and self.price:
            self.save_percentage = round((self.price - self.discount_price) / self.price * 100, 2)
        else:
            self.save_percentage = 0
        super().save(*args, **kwargs)

    save_percentage = models.FloatField(default=0)

    def __str__(self):
        return self.name

ABOUT_CHOICES = [
    ('founder', 'Founder'),
    ('deepjewel_team', 'DeepJewel Team'),
]
class AboutUs(models.Model):
    name = models.CharField(max_length=255)
    title = models.CharField(max_length=255)
    description = models.TextField()
    about_choice = models.CharField(max_length=50, choices=ABOUT_CHOICES)
    image = models.ImageField(upload_to='about_us/')
    is_active = models.BooleanField(default=True)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return self.title
    
class Locations(models.Model):
    name = models.CharField(max_length=255)
    mall_name = models.CharField(max_length=255, blank=False)
    address = models.TextField(blank=False)
    is_active = models.BooleanField(default=True)
    phone = models.CharField(max_length=20, blank=False)
    hours = models.CharField(max_length=100)
    image = models.ImageField(upload_to='locations/')

    def __str__(self):
        return self.name