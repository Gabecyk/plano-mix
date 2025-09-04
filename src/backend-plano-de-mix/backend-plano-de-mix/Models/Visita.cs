using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace backend_plano_de_mix.Models
{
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

        [NotMapped]
        public string Nome { get; set; } // Combined Data & Shopping

        [ForeignKey("Usuario")]
        public int ID_Usuario { get; set; } // Foreign Key
    }
}
