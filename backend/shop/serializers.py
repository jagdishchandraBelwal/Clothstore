from django.contrib.auth.models import User
from rest_framework import serializers
from .models import Product, ProductVariant, Cart, CartItem,Wardrobe, WardrobeItem, ResaleListing


# shop/serializers.py
from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token["username"] = user.username
        token["is_staff"] = user.is_staff
        token["is_superuser"] = user.is_superuser
        token["email"] = user.email
        return token
# from rest_framework import serializers
# from .models import Product

# shop/serializers.py
class ProductSerializer(serializers.ModelSerializer):
    class Meta:
        model = Product
        # fields = ["id", "owner", "name", "description", "price", "image", "created_at"]
        fields = '__all__'
        read_only_fields = ["id", "owner", "created_at"]
        

    def create(self, validated_data):
        # Automatically set owner from request user
        request = self.context.get("request")
        validated_data["owner"] = request.user
        return super().create(validated_data)

def get_image(self, obj):
        request = self.context.get("request")
        if obj.image:
            return request.build_absolute_uri(obj.image.url)
        return None

class RegisterSerializer(serializers.ModelSerializer):
    password = serializers.CharField(write_only=True)
    class Meta:
        model = User
        fields = ["username", "email", "password"]
    def create(self, validated_data):
        return User.objects.create_user(**validated_data)

class ProductVariantSerializer(serializers.ModelSerializer):
    class Meta:
        model = ProductVariant
        fields = ["id", "color", "size", "stock"]

# class ProductSerializer(serializers.ModelSerializer):
#     variants = ProductVariantSerializer(many=True, read_only=True)
#     class Meta:
#         model = Product
#         fields = ["id", "name", "slug", "description", "price", "cover_image", "variants"]

class CartItemWriteSerializer(serializers.ModelSerializer):
    class Meta:
        model = CartItem
        fields = ["variant", "quantity"]

class CartItemReadSerializer(serializers.ModelSerializer):
    variant = ProductVariantSerializer(read_only=True)
    class Meta:
        model = CartItem
        fields = ["id", "variant", "quantity"]

class CartSerializer(serializers.ModelSerializer):
    items = CartItemReadSerializer(many=True, read_only=True)
    class Meta:
        model = Cart
        fields = ["id", "is_active", "items"]



class WardrobeItemSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(source="product.name", read_only=True)

    class Meta:
        model = WardrobeItem
        fields = ["id", "product", "product_name", "added_at"]

class WardrobeSerializer(serializers.ModelSerializer):
    items = WardrobeItemSerializer(source="wardrobeitem_set", many=True, read_only=True)

    class Meta:
        model = Wardrobe
        fields = ["id", "user", "items"]

class ResaleListingSerializer(serializers.ModelSerializer):
    product_name = serializers.CharField(source="product.name", read_only=True)

    class Meta:
        model = ResaleListing
        fields = ["id", "seller", "product", "product_name", "price", "condition", "active", "created_at"]
