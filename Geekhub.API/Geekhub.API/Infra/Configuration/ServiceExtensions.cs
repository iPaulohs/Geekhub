using Geekhub.API.Application.Services;

namespace Geekhub.API.Infra.Configuration
{
    public static class ServiceExtensions
    {
        extension(IServiceCollection services)
        {
            public void AddServiceExtensions(IConfiguration configuration)
            {
                services.AddOpenApi();
                AddFirebaseExtensions(services, configuration);
                AddAuthenticationExtensions(services, configuration);
                AddAutorizationExtensions(services);
                AddCorsExtensions(services);
                AddRateLimitExtensions(services);
                AddControllerExtensions(services);
                AddMongoDbAdapter(services, configuration);
                AddRedisAdapter(services, configuration);
                AddApplicationServices(services);
                AddMapsterExtensions(services);
            }
        }

        private static void AddFirebaseExtensions(IServiceCollection services, IConfiguration configuration)
        {
            var app = FirebaseApp.Create(new AppOptions
            {
                Credential = GoogleCredential.FromJson(
                    JsonSerializer.Serialize(configuration.GetSection("FirebaseAdmin")
                    .GetChildren()
                    .ToDictionary(x => x.Key, x => x.Value))),
                ProjectId = configuration["FirebaseAdmin:project_id"]
            });

            services.AddSingleton(app);
            services.AddSingleton(FirebaseAuth.GetAuth(app));
        }
        private static void AddAuthenticationExtensions(IServiceCollection services, IConfiguration configuration)
        {
            var projectId = configuration["Firebase:project_id"];

            services
                .AddAuthentication("Bearer")
                .AddJwtBearer("Bearer", options =>
                {
                    options.Authority = "https://securetoken.google.com/geekhub-bfb6a";

                    options.TokenValidationParameters = new TokenValidationParameters
                    {
                        ValidateIssuer = true,
                        ValidIssuer = "https://securetoken.google.com/geekhub-bfb6a",

                        ValidateAudience = true,
                        ValidAudience = "geekhub-bfb6a",

                        ValidateLifetime = true
                    };

                    options.Events = new JwtBearerEvents
                    {
                        OnTokenValidated = context =>
                        {
                            if (context.Principal?.Identity is not ClaimsIdentity identity)
                            {
                                context.Fail("Invalid identity");
                                return Task.CompletedTask;
                            }

                            var provider = context.Principal?.FindFirst("provider_id")?.Value;
                            var isAnonymous = provider == "anonymous";

                            identity.AddClaim(new Claim("is_anonymous", isAnonymous ? "true" : "false"));

                            return Task.CompletedTask;
                        },
                    };
                });

        }
        private static void AddAutorizationExtensions(IServiceCollection services)
        {
            services.AddAuthorizationBuilder()
            .AddPolicy("RegisteredUser", policy => policy.RequireClaim("is_anonymous", "false"))
            .SetFallbackPolicy(new AuthorizationPolicyBuilder()
            .RequireAuthenticatedUser()
            .Build());
        }
        private static void AddCorsExtensions(IServiceCollection services)
        {
            services.AddCors(options =>
            {
                options.AddPolicy("DevPolicy", policy =>
                {
                    policy
                        .WithOrigins("http://localhost:4200")
                        .AllowCredentials()
                        .AllowAnyHeader()
                        .AllowAnyMethod();
                });
            });
        }
        private static void AddRateLimitExtensions(IServiceCollection services)
        {
            services.AddRateLimiter(options =>
            {
                options.AddFixedWindowLimiter("auth",
                    opt =>
                    {
                        opt.PermitLimit = 1;
                        opt.Window = TimeSpan.FromSeconds(1);
                    });
            });
        }
        private static void AddControllerExtensions(IServiceCollection services)
        {
            services.AddControllers(options =>
            {
                options.Filters.Add(new ProducesAttribute("application/json"));
            });
        }
        private static void AddMongoDbAdapter(IServiceCollection services, IConfiguration configuration)
        {
            services.AddSingleton<IMongoClient>(sp =>
            {
                var connectionString = configuration.GetConnectionString("MongoDb");

                if (string.IsNullOrWhiteSpace(connectionString))
                {
                    throw new InvalidOperationException("Connection string 'MongoDb' não está configurada. Verifique o arquivo de configuração e a chave 'ConnectionStrings:Redis'.");
                }

                return new MongoClient(connectionString);
            });

            services.AddSingleton<IdentityDatabase>();
        }
        private static void AddRedisAdapter(IServiceCollection services, IConfiguration configuration)
        {
            services.AddSingleton<IConnectionMultiplexer>(sp =>
            {
                var connectionString = configuration.GetConnectionString("Redis");

                if (string.IsNullOrWhiteSpace(connectionString))
                {
                    throw new InvalidOperationException("Connection string 'Redis' não está configurada. Verifique o arquivo de configuração e a chave 'ConnectionStrings:Redis'.");
                }

                return ConnectionMultiplexer.Connect(connectionString);
            });
        }
        private static void AddApplicationServices(IServiceCollection services)
        {
            services.AddScoped<IUserService, UserService>();
        }
        private static void AddMapsterExtensions(IServiceCollection services)
        {
            var config = TypeAdapterConfig.GlobalSettings;
            config.Scan(typeof(Program).Assembly);
            services.AddSingleton(config);
            services.AddScoped<IMapper, ServiceMapper>();
        }
    }
}
