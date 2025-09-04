using System.ComponentModel.DataAnnotations;

namespace backend_plano_de_mix.Models
{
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
}
