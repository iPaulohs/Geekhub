namespace Geekhub.API.Infra.Databases
{
    public class IdentityDatabase(IMongoClient client)
    {
        private IMongoDatabase Database { get; } = client.GetDatabase("Identity");

        public IMongoCollection<User> Users
            => Database.GetCollection<User>("Users");
    }
}
