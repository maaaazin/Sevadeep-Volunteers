import React from 'react'

export const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();
  const { toast } = useToast();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);

    // Mock authentication - in real app, this would call an API
    setTimeout(() => {
      if (email && password) {
        toast({
          title: "Welcome back!",
          description: "You have successfully signed in.",
        });
        
        // Route based on email (mock logic)
        if (email.includes('admin')) {
          navigate('/admin/dashboard');
        } else {
          navigate('/dashboard');
        }
      } else {
        toast({
          variant: "destructive",
          title: "Error",
          description: "Please fill in all fields.",
        });
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen bg-gradient-subtle flex items-center justify-center p-4">
      <Card className="w-full max-w-md bg-card shadow-elevated border-0 rounded-2xl overflow-hidden">
        <CardContent className="p-8">
          {/* Logo and Header */}
          <div className="text-center mb-8">
            <img 
              src={sevadeepLogo} 
              alt="Sevadeep" 
              className="h-16 w-16 mx-auto mb-4" 
            />
            <h1 className="text-2xl font-bold text-foreground mb-1">SEVADEEP</h1>
            <p className="text-sm text-muted-foreground mb-6">Volunteer's Platform</p>
            
            <div className="bg-accent/50 rounded-xl p-6 mb-6">
              <h2 className="text-xl font-semibold text-foreground mb-2">Welcome Back</h2>
              <p className="text-sm text-muted-foreground">Sign in to your volunteer account</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <Label htmlFor="email" className="text-sm font-medium text-foreground">
                Email
              </Label>
              <div className="mt-1 relative">
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="h-12 rounded-xl border-2 border-border focus:border-primary transition-smooth"
                  required
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <div className="w-6 h-6 bg-secondary rounded-full flex items-center justify-center">
                    <span className="text-xs text-secondary-foreground font-medium">M</span>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <Label htmlFor="password" className="text-sm font-medium text-foreground">
                Password
              </Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="mt-1 h-12 rounded-xl border-2 border-border focus:border-primary transition-smooth"
                required
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Checkbox
                  id="remember"
                  checked={rememberMe}
                  onCheckedChange={(checked) => setRememberMe(!checked)}
                />
                <Label htmlFor="remember" className="text-sm text-muted-foreground">
                  Remember me
                </Label>
              </div>
              <Link 
                to="/forgot-password" 
                className="text-sm text-primary hover:text-primary-hover transition-smooth"
              >
                Forgot password?
              </Link>
            </div>

            <Button
              type="submit"
              disabled={isLoading}
              className="w-full h-12 bg-gradient-warm hover:opacity-90 transition-smooth rounded-xl font-medium"
            >
              {isLoading ? "Signing in..." : "Sign In"}
            </Button>

            <div className="text-center">
              <p className="text-sm text-muted-foreground">
                Don't have an account?{" "}
                <Link 
                  to="/signup" 
                  className="text-primary hover:text-primary-hover font-medium transition-smooth"
                >
                  Join us
                </Link>
              </p>
            </div>
          </form>

          {/* Footer */}
          <div className="mt-8 text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <img src={sevadeepLogo} alt="Sevadeep" className="h-6 w-6" />
            </div>
            <p className="text-xs text-muted-foreground">
              2024 Sevadeep. Making a difference together
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};

export default Login
