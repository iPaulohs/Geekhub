namespace Geekhub.API.Infra.Configuration
{
    public static class AppExtensions
    {
        extension(WebApplication app)
        {
            public void AddAppExtensions()
            {
                app.UseCors("DevPolicy");

                app.UseRouting();

                app.UseAuthentication();
                app.UseAuthorization();

                app.MapOpenApi().AllowAnonymous();
                app.MapScalarApiReference().AllowAnonymous();
                app.MapControllers();
            }
        }
    }
}
