using System.ComponentModel.DataAnnotations.Schema;
using System.ComponentModel.DataAnnotations;

namespace backend_plano_de_mix.Models
{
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
}
