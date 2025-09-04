using System.ComponentModel.DataAnnotations;

namespace backend_plano_de_mix.Models
{
    public class Usuario
    {
        [Key]
        public int ID_Usuario { get; set; }

        [StringLength(50)]
        public string? Nome { get; set; }

        [Required, StringLength(50)]
        public string Senha { get; set; }

        [Required, StringLength(50)]
        public string Login { get; set; }

        public bool Tipo { get; set; } // Admin / Usuário

        public string? Email { get; set; }
    }
}
