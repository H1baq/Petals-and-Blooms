from rest_framework import serializers
from .models import Category, Product

class ProductSerializer(serializers.ModelSerializer):
    # This pulls the name of the category instead of just the ID number
    category_name = serializers.ReadOnlyField(source='category.name')

    class Meta:
        model = Product
        fields = [
            'id', 
            'name', 
            'category_name', 
            'price', 
            'description', 
            'image', 
            'stock', 
            'is_featured'
        ]