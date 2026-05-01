# ✅ STEP 8 (Optional): Admin Panel
from django.contrib import admin
from .models import ContactForm, Slider, Product, AboutUs, Locations    


@admin.register(ContactForm)
class ContactFormAdmin(admin.ModelAdmin):
    list_display = ('full_name', 'email', 'phone', 'address', 'created_at')
    search_fields = ('full_name', 'email')
    list_filter = ('created_at',)
    readonly_fields = ('created_at',)                                                                                                                                                                                                                                                
@admin.register(Slider)
class SliderAdmin(admin.ModelAdmin):
    list_display = ('title', 'subtitle', 'image', 'is_active', 'created_at', 'updated_at')
    list_filter = ('is_active',)
    search_fields = ('title',)
    list_per_page = 10

@admin.register(Product)
class ProductAdmin(admin.ModelAdmin):
    list_display = ('name', 'collection', 'price', 'original_price', 'discount_price', 'save_percentage', 'quantity', 'created_at')
    list_filter = ('collection',) 
    search_fields = ('name',)
    list_per_page = 10

@admin.register(AboutUs)
class AboutUsAdmin(admin.ModelAdmin):
    list_display = ('name', 'title', 'about_choice',"image", 'created_at', 'updated_at')
    list_filter = ('about_choice',) 
    search_fields = ('name',)
    list_per_page = 10

@admin.register(Locations)
class LocationsAdmin(admin.ModelAdmin):
    list_display = ('name', 'mall_name', 'address', 'phone', 'hours', 'image')
    list_filter = ('is_active',) 
    search_fields = ('name',)
    list_per_page = 10
