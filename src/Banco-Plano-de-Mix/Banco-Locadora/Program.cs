using Microsoft.EntityFrameworkCore;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace Plano_de_mix
{
    internal class Program
    {
        public class Loja
        {
            [Key]
            public int ID_Lojas { get; set; }

            [Required, StringLength(50)]
            public string Nome { get; set; }

            [StringLength(50)]
            public string Classificacao { get; set; }

            [StringLength(50)]
            public string Segmento { get; set; }

            [StringLength(50)]
            public string Atividade { get; set; }
        }

        public class Shopping
        {
            [Key]
            public int ID_Shopping { get; set; }

            [Required, StringLength(50)]
            public string Nome { get; set; }

            [StringLength(50)]
            public string Localizacao { get; set; }

            [StringLength(50)]
            public string Observacao { get; set; }
        }

        public class Visita
        {
            [Key]
            public int ID_Visita { get; set; }

            [Required]
            public DateTime Data { get; set; }

            [ForeignKey("Shopping")]
            public int ID_Shopping { get; set; } // Foreign Key

            [StringLength(50)]
            public string Observacao { get; set; }

            [NotMapped] // This property is not mapped to the database
            public string Nome { get; set; } // Combined Data & Shopping

            [ForeignKey("Usuario")]
            public int ID_Usuario { get; set; } // Foreign Key
        }

        public class ShoppingLojas
        {
            [Key]
            public int ID_Shopping_Lojas { get; set; }

            [ForeignKey("Loja")]
            public int ID_Loja { get; set; } // Foreign Key

            [ForeignKey("Visita")]
            public int ID_Visita { get; set; } // Foreign Key

            public bool Status { get; set; } // Entrou / Saiu

            public int Piso { get; set; }

            [ForeignKey("LojaEsquerda")]
            public int LojaEsquerda { get; set; } // Foreign Key

            [ForeignKey("LojaDireita")]
            public int LojaDireita { get; set; } // Foreign Key
        }

        public class Usuario
        {
            [Key]
            public int ID_Usuario { get; set; }

            [Required, StringLength(50)]
            public string Nome { get; set; }

            [Required, StringLength(50)]
            public string Login { get; set; }

            [Required, StringLength(50)]
            public string Senha { get; set; }

            public bool Tipo { get; set; } // Admin / Usuário

            public string? Email { get; set; }
        }

        public class ApplicationContext : DbContext 
        { 
            public DbSet<Loja> Lojas { get; set; }
            public DbSet<Shopping> Shoppings { get; set; }
            public DbSet<Visita> Visitas { get; set; }
            public DbSet<ShoppingLojas> ShoppingLojas { get; set; }
            public DbSet<Usuario> Usuarios { get; set; }


            protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
            {
                _ = optionsBuilder.UseSqlServer(@"Server=.\SQLEXPRESS;Database = PlanoDeMix;Trusted_Connection=true;TrustServerCertificate=true;");
            }
        }
        
        public static void Main(string[] args)
        {
            using (var context = new ApplicationContext())
            {
                var user = new Usuario()
                {

                    Nome = "Gabriel Santiago Silva",
                    Login = "gabriel.santiago",
                    Tipo = true,
                    Senha = "123456"
                };

                context.Add(user);

                context.SaveChanges();
            }

        }

    }
}