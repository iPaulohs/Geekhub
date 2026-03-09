using MongoDB.Bson;
using MongoDB.Bson.Serialization.Attributes;

namespace Geekhub.API.Domain.Models
{
    public class User
    {
        [BsonId]
        [BsonGuidRepresentation(GuidRepresentation.Standard)]
        public required Guid Id { get; set; }
        public required string FirebaseUid { get; set; }
        public required string DisplayName { get; set; }
        public required string Email { get; set; }
        public required string Username { get; set; }
        public required string PhotoUrl { get; set; }
        public DateTime CreatedAt { get; set; }
        public DateTime BirthDate { get; set; }
        public string? Bio { get; set; }
        public bool Completed { get; set; }
        public DateTime? CompleteDate { get; set; }
    }
}
