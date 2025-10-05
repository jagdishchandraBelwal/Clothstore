# # backend/core/urls.py
# from django.contrib import admin
# from django.http import JsonResponse
# from django.urls import path
# from django.conf import settings
# from django.conf.urls.static import static

# from rest_framework_simplejwt.views import TokenObtainPairView, TokenRefreshView
# from shop.views import (
#     RegisterView,
#     ProductListView,
#     ProductDetailView,
#     CartView,
#     CheckoutView,
# )
# from .jwt import MyTokenObtainPairSerializer
# # Optional welcome JSON at root
# def root(request):
#     return JsonResponse({
#         "status": "ok",
#         "app": "ClothStore API",
#         "admin": "/admin",
#         "products": "/api/products/",
#         "auth": {
#             "register": "/api/auth/register/",
#             "login": "/api/auth/login/",
#             "refresh": "/api/auth/refresh/",
#         },
#         "cart": "/api/cart/",
#         "checkout": "/api/checkout/",
#     })

# urlpatterns = [
#     path("", root),  # GET / -> small JSON
#     path("admin/", admin.site.urls),

#     # Auth (JWT)
#     path("api/auth/register/", RegisterView.as_view()),
#     path("api/auth/login/", TokenObtainPairView.as_view()),
#     path("api/auth/refresh/", TokenRefreshView.as_view()),

#     # Products
#     path("api/products/", ProductListView.as_view()),
#     path("api/products/<slug:slug>/", ProductDetailView.as_view()),

#     # Cart & Checkout
#     path("api/cart/", CartView.as_view()),
#     path("api/checkout/", CheckoutView.as_view()),
# ]

# backend/core/urls.py
# from django.contrib import admin
# from django.http import JsonResponse
# from django.urls import path
# from django.conf import settings
# from django.conf.urls.static import static

# from rest_framework_simplejwt.views import  TokenRefreshView

# from shop.views import (
#     RegisterView,
#     ProductListView,
#     ProductDetailView,
#     CartView,
#     CheckoutView,
#     CloseAccountView,
#      MyTokenObtainPairView
# )
# # from .views import MyTokenObtainPairView
# # from shop.views import CloseAccountView

# # --- Custom JWT view that injects extra claims (username, is_staff) ---
# # Make sure MyTokenObtainPairSerializer exists in core/jwt.py (see note below).
# # from .views import MyTokenObtainPairView

# # ---------------------------------------------------------------------

# # Optional welcome JSON at root
# def root(request):
#     return JsonResponse({
#         "status": "ok",
#         "app": "ClothStore API",
#         "admin": "/admin/",
#         "products": "/api/products/",
#         "auth": {
#             "register": "/api/auth/register/",
#             "login": "/api/auth/login/",
#             "refresh": "/api/auth/refresh/",
#         },
#         "cart": "/api/cart/",
#         "checkout": "/api/checkout/",
#     })

# urlpatterns = [
#     path("", root),  # GET / -> small JSON
#     path("admin/", admin.site.urls),

#     # Auth (JWT)
#     path("api/auth/register/", RegisterView.as_view()),
#     # path("api/auth/login/", MyTokenView.as_view()),   # <-- use custom token view
#     path("api/auth/login/", MyTokenObtainPairView.as_view(), name="token_obtain_pair"),
#     path("api/auth/refresh/", TokenRefreshView.as_view()),

#     # Products
#     path("api/products/", ProductListView.as_view()),
#     path("api/products/<slug:slug>/", ProductDetailView.as_view()),

#     # Cart & Checkout
#     path("api/cart/", CartView.as_view()),
#     path("api/checkout/", CheckoutView.as_view()),
#     # path("api/auth/close-account/", CloseAccountView.as_view(), name="close-account"),
#      path("api/auth/close-account/", CloseAccountView.as_view(), name="close-account"),
# ]

# # Serve static files (admin/DRF assets) in development
# if settings.DEBUG:
#     urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)


from django.contrib import admin
from django.http import JsonResponse
from django.urls import path, include
from django.conf import settings
from django.conf.urls.static import static

from rest_framework_simplejwt.views import TokenRefreshView
from django.urls import re_path
from django.views.static import serve



from shop.views import (
    RegisterView,
    ProductListView,
    ProductDetailView,
    CartView,
    CheckoutView,
    CloseAccountView,
    MyTokenObtainPairView,  # custom login
    WardrobeView, AddToWardrobeView, ResaleListingView,AddProductView, MyProductsView,AIGenerateDescriptionView
)

# Optional welcome JSON at root
def root(request):
    return JsonResponse({
        "status": "ok",
        "app": "ClothStore API",
        "admin": "/admin/",
        "products": "/api/products/",
        "auth": {
            "register": "/api/auth/register/",
            "login": "/api/auth/login/",
            "refresh": "/api/auth/refresh/",
            "close_account": "/api/auth/close-account/",
        },
        "cart": "/api/cart/",
        "checkout": "/api/checkout/",
    })

urlpatterns = [
    path("", root),  
    path("admin/", admin.site.urls),
    path("api/", include("shop.urls")), 

    # 🔐 Auth endpoints
    path("api/auth/register/", RegisterView.as_view(), name="register"),
    path("api/auth/login/", MyTokenObtainPairView.as_view(), name="token_obtain_pair"),
    path("api/auth/refresh/", TokenRefreshView.as_view(), name="token_refresh"),
    path("api/auth/close-account/", CloseAccountView.as_view(), name="close_account"),

    # 🛒 Product endpoints
# 🛒 Product endpoints
path("api/my-products/", MyProductsView.as_view(), name="my-products"),
path("api/products/", ProductListView.as_view(), name="product_list"),
path("api/products/add/", AddProductView.as_view(), name="add-product"),  # put BEFORE slug!
path("api/products/<slug:slug>/", ProductDetailView.as_view(), name="product_detail"),


    # 🛍️ Cart & Checkout
    path("api/cart/", CartView.as_view(), name="cart"),
    path("api/checkout/", CheckoutView.as_view(), name="checkout"),

    path("api/wardrobe/", WardrobeView.as_view(), name="wardrobe"),
    path("api/wardrobe/add/", AddToWardrobeView.as_view(), name="add-wardrobe"),
    path("api/resale/", ResaleListingView.as_view(), name="resale"),
    # path("api/products/add/", ProductCreateView.as_view(), name="product-add"),
    # path("api/products/add/", AddProductView.as_view(), name="add-product"),
    path("api/ai/generate-description/", AIGenerateDescriptionView.as_view(), name="ai-generate-description"),
]

# Serve static files (only in DEBUG/dev mode)
urlpatterns += [
    re_path(r"^media/(?P<path>.*)$", serve, {"document_root": settings.MEDIA_ROOT}),
]

# Optional static (for CSS/JS)
urlpatterns += static(settings.STATIC_URL, document_root=settings.STATIC_ROOT)
