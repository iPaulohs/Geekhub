using Geekhub.API.Infra.Configuration;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddServiceExtensions(builder.Configuration);

var app = builder.Build();

app.AddAppExtensions();

app.Run();
