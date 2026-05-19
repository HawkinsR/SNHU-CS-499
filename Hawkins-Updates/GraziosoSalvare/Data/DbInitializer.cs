using System;
using System.Linq;

namespace GraziosoSalvare.Data
{
    public static class DbInitializer
    {
        public static void Initialize(GSDbContext context)
        {
            context.Database.EnsureCreated();

            if (context.Animals.Any())
            {
                return;
            }

            var animals = new Animal[]
            {
                new Animal
                {
                    Name = "Rocky",
                    Species = "Dog",
                    Breed = "German Shepherd",
                    Age = 4,
                    Gender = "Male",
                    Description = "Highly trained, energetic and loyal rescue dog.",
                    Status = "Active Duty",
                    CreatedDate = DateTime.UtcNow,
                    UpdatedDate = DateTime.UtcNow,
                    Location = "Rescue Station East"
                },
                new Animal
                {
                    Name = "Luna",
                    Species = "Dog",
                    Breed = "Labrador Retriever",
                    Age = 3,
                    Gender = "Female",
                    Description = "Gentle, water rescue specialist with a friendly demeanor.",
                    Status = "Available",
                    CreatedDate = DateTime.UtcNow,
                    UpdatedDate = DateTime.UtcNow,
                    Location = "Training Center Central"
                },
                new Animal
                {
                    Name = "Whisker",
                    Species = "Cat",
                    Breed = "Domestic Shorthair",
                    Age = 2,
                    Gender = "Male",
                    Description = "Friendly companion and excellent mouser.",
                    Status = "Adopted",
                    CreatedDate = DateTime.UtcNow,
                    UpdatedDate = DateTime.UtcNow,
                    Location = "Shelter South"
                }
            };

            context.Animals.AddRange(animals);
            context.SaveChanges();
        }
    }
}
