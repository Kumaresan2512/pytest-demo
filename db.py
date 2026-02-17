class Database:
    def __init__(self):
        self.users = []

    def add_user(self, user):
        self.users.append(user)

    def delete_user(self, user):
        if user in self.users:
            self.users.remove(user)
        else:
            raise ValueError("User not found")

    def get_user(self, user):
        return user if user in self.users else None