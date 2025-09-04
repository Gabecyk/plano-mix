using Microsoft.EntityFrameworkCore;

namespace backend_plano_de_mix.Models
{
        public class PlanoDeMixContext : DbContext
        {
            public PlanoDeMixContext(DbContextOptions<PlanoDeMixContext> options) : base(options)
            {
            }

            //protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
            //{
            //    optionsBuilder.UseSqlServer(@"Server=.\SQLEXPRESS;Database=Locadora;Trusted_Connection=true;TrustServerCertificate=true");
            //}

            public DbSet<Loja> Lojas { get; set; } = null!;
            public DbSet<Shopping> Shoppings { get; set; } = null!;
            public DbSet<ShoppingLojas> ShoppingsLojas { get; set; } = null!;
            public DbSet<Visita> Visitas { get; set; } = null!;
            public DbSet<Usuario> Usuarios { get; set; } = null!;

        }
}
