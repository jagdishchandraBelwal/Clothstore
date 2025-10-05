from django.urls import path
from .views import (
    ProductListView,
    ProductDetailView,
    AddProductView,
    WardrobeView,
    AddToWardrobeView,
    ResaleListingView,
)

urlpatterns = [
    path("products/", ProductListView.as_view(), name="product_list"),
    path("products/add/", AddProductView.as_view(), name="add_product"),
    path("products/<int:pk>/", ProductDetailView.as_view(), name="product_detail"),

    path("wardrobe/", WardrobeView.as_view(), name="wardrobe"),
    path("wardrobe/add/", AddToWardrobeView.as_view(), name="add_wardrobe"),
    path("resale/", ResaleListingView.as_view(), name="resale"),
]
