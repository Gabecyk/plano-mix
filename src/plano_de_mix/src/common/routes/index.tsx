const appRoutes = {
  base: {
    path: "/",
    link() {
      return this.path;
    },

    shoppingDashboard: {
      path: "/dashboard",
      link() {
        return this.path;
      },
    },
    resetPassword: {
      path: "/reset-password",
      link(token: string, email: string) {
        return `${this.path}?token=${token}&email=${email}`;
      },
    },
  },
} as const;

export default appRoutes;
