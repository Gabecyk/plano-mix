using System.ComponentModel.DataAnnotations;

namespace backend_plano_de_mix.Models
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
}
