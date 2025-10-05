# # backend/shop/views.py (or a new file like backend/core/jwt.py)
# from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

# class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
#     @classmethod
#     def get_token(cls, user):
#         token = super().get_token(user)
#         token["username"] = user.username
#         token["is_staff"] = user.is_staff
#         return token


from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

class MyTokenObtainPairSerializer(TokenObtainPairSerializer):
    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)
        token["username"] = user.username
        token["is_staff"] = user.is_staff
        return token

    def validate(self, attrs):
        data = super().validate(attrs)

        # Force backend response to include correct values
        data["username"] = self.user.username
        data["is_staff"] = self.user.is_staff
        return data

