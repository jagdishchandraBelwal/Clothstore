from decimal import Decimal
from django.contrib.auth.models import User
from rest_framework import generics, permissions, status
from rest_framework.response import Response
from rest_framework.views import APIView
from .models import Product, ProductVariant, Cart, CartItem, Order, OrderItem, Wardrobe, WardrobeItem, ResaleListing
from .serializers import (
    RegisterSerializer, ProductSerializer, CartSerializer, CartItemWriteSerializer,MyTokenObtainPairSerializer,WardrobeSerializer, WardrobeItemSerializer, ResaleListingSerializer
)
# from rest_framework.views import APIView
# from rest_framework.response import Response
# from rest_framework import status, permissions
# from django.contrib.auth.models import User
from rest_framework_simplejwt.views import TokenObtainPairView
# from .serializers import MyTokenObtainPairSerializer
import os, requests
from core.jwt import MyTokenObtainPairSerializer

from rest_framework.permissions import IsAuthenticated
# from openai import OpenAI # type: ignore
import openai
from django.conf import settings
# import openai
openai.api_key = settings.HF_API_KEY


class AIGenerateDescriptionView(APIView):
    def post(self, request):
        name = request.data.get("name", "")
        category = request.data.get("category", "")
        condition = request.data.get("condition", "")

        if not name:
            return Response({"error": "Product name is required"}, status=status.HTTP_400_BAD_REQUEST)

        prompt = (
    f"Generate a short, engaging e-commerce description for this item.\n"
    f"Product: {name}\nCategory: {category}\nCondition: {condition}\n"
    f"Use a friendly and persuasive tone with 2–3 keywords and around 3 sentences."
)


        HF_KEY = os.getenv("HF_API_KEY") or "hf_your_real_token_here"
        # model_url = "https://api-inference.huggingface.co/models/google/flan-t5-base"
        model_url = "https://api-inference.huggingface.co/models/facebook/bart-large-cnn"
        # model_url = "https://api-inference.huggingface.co/models/HuggingFaceH4/zephyr-7b-alpha"







        try:
            r = requests.post(
                model_url,
                headers={"Authorization": f"Bearer {HF_KEY}"},
                json={"inputs": prompt},
                timeout=60
            )

            if r.status_code != 200:
                return Response(
                    {"error": f"Hugging Face error {r.status_code}: {r.text}"},
                    status=status.HTTP_502_BAD_GATEWAY
                )

            data = r.json()
            description = data[0].get("generated_text") or data[0].get("summary_text") or "No output"

            return Response({"description": description.strip()}, status=status.HTTP_200_OK)

        except Exception as e:
            return Response({"error": str(e)}, status=status.HTTP_500_INTERNAL_SERVER_ERROR)
# from rest_framework import generics, permissions
# from .models import Product
# from .serializers import ProductSerializer
# shop/views.py
class AddProductView(APIView):
    permission_classes = [permissions.IsAuthenticated]

    def post(self, request, *args, **kwargs):
        serializer = ProductSerializer(data=request.data, context={"request": request})
        if serializer.is_valid():
            product = serializer.save()
            return Response(ProductSerializer(product).data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

class MyProductsView(generics.ListAPIView):
    serializer_class = ProductSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_queryset(self):
        # Only return products owned by logged-in user
        return Product.objects.filter(owner=self.request.user).order_by("-created_at")


# from rest_framework_simplejwt.views import TokenObtainPairView

class MyTokenObtainPairView(TokenObtainPairView):
    serializer_class = MyTokenObtainPairSerializer

    def post(self, request, *args, **kwargs):
        response = super().post(request, *args, **kwargs)

        print("Login user:", self.serializer_class.user if hasattr(self.serializer_class, "user") else "No user")
        print("DB check is_staff:", request.user.is_staff if request.user.is_authenticated else "Anonymous")
        print("Response data:", response.data)

        return response


    # print("JWT login response:", response.data)

    def delete(self, request):
        user = request.user
        username = user.username
        user.delete()
        return Response({"detail": f"Account '{username}' has been deleted."}, status=status.HTTP_200_OK)

# from .serializers import ProductSerializer
class RegisterView(generics.CreateAPIView):
    queryset = User.objects.all()
    serializer_class = RegisterSerializer
    permission_classes = [permissions.AllowAny]

class ProductListView(generics.ListAPIView):
    queryset = Product.objects.prefetch_related("variants").order_by("-id")
    serializer_class = ProductSerializer
    permission_classes = [permissions.AllowAny]

class ProductDetailView(generics.RetrieveAPIView):
    queryset = Product.objects.prefetch_related("variants")
    serializer_class = ProductSerializer
    lookup_field = "slug"
    permission_classes = [permissions.AllowAny]

def get_or_create_active_cart(user):
    cart, _ = Cart.objects.get_or_create(user=user, is_active=True)
    return cart

class CartView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    def get(self, request):
        cart = get_or_create_active_cart(request.user)
        return Response(CartSerializer(cart).data)

    def post(self, request):
        cart = get_or_create_active_cart(request.user)
        ser = CartItemWriteSerializer(data=request.data)
        ser.is_valid(raise_exception=True)
        variant = ser.validated_data["variant"]
        qty = ser.validated_data["quantity"]
        item, created = CartItem.objects.get_or_create(cart=cart, variant=variant, defaults={"quantity": qty})
        if not created:
            item.quantity += qty
            item.save()
        return Response(CartSerializer(cart).data, status=status.HTTP_201_CREATED)

    def delete(self, request):
        cart = get_or_create_active_cart(request.user)
        item_id = request.query_params.get("item_id")
        if not item_id:
            return Response({"detail": "item_id required"}, status=400)
        CartItem.objects.filter(cart=cart, id=item_id).delete()
        return Response(CartSerializer(cart).data)

class CheckoutView(APIView):
    permission_classes = [permissions.IsAuthenticated]
    def post(self, request):
        cart = get_or_create_active_cart(request.user)
        if not cart.items.exists():
            return Response({"detail": "Cart empty"}, status=400)
        total = Decimal("0.00")
        for it in cart.items.select_related("variant", "variant__product"):
            if it.variant.stock < it.quantity:
                return Response({"detail": "Out of stock"}, status=409)
            total += it.quantity * it.variant.product.price
        order = Order.objects.create(user=request.user, total_amount=total, status="PLACED")
        for it in cart.items.all():
            OrderItem.objects.create(order=order, variant=it.variant, quantity=it.quantity, unit_price=it.variant.product.price)
            it.variant.stock -= it.quantity
            it.variant.save()
        cart.is_active = False
        cart.save()
        return Response({"order_id": order.id, "total": str(order.total_amount)}, status=201)


class CloseAccountView(APIView):
    def delete(self, request):
        user = request.user
        if not user.is_authenticated:
            return Response({"error": "Not authenticated"}, status=status.HTTP_401_UNAUTHORIZED)

        user.delete()
        return Response({"message": "Account deleted successfully"}, status=status.HTTP_200_OK)
    



class WardrobeView(generics.RetrieveAPIView):
    serializer_class = WardrobeSerializer
    permission_classes = [permissions.IsAuthenticated]

    def get_object(self):
        wardrobe, _ = Wardrobe.objects.get_or_create(user=self.request.user)
        return wardrobe

class AddToWardrobeView(generics.CreateAPIView):
    serializer_class = WardrobeItemSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        wardrobe, _ = Wardrobe.objects.get_or_create(user=self.request.user)
        serializer.save(wardrobe=wardrobe)

class ResaleListingView(generics.ListCreateAPIView):
    queryset = ResaleListing.objects.filter(active=True)
    serializer_class = ResaleListingSerializer
    permission_classes = [permissions.IsAuthenticated]

    def perform_create(self, serializer):
        serializer.save(seller=self.request.user)
