from rest_framework_simplejwt.serializers import TokenObtainPairSerializer

class CustomTokenSerializer(TokenObtainPairSerializer):

    @classmethod
    def get_token(cls, user):
        token = super().get_token(user)

        if user.is_superuser:
            token["role"] = "admin"

        elif user.groups.filter(name="HR").exists():
            token["role"] = "hr"

        elif user.groups.filter(name="employee").exists():
            token["role"] = "employee"

        else:
            token["role"] = "employee"

        return token

    def validate(self, attrs):
        data = super().validate(attrs)

        if self.user.is_superuser:
            data["role"] = "admin"

        elif self.user.groups.filter(name="HR").exists():
            data["role"] = "hr"

        elif self.user.groups.filter(name="employee").exists():
            data["role"] = "employee"

        else:
            data["role"] = "employee"

        return data
