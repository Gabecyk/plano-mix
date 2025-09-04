namespace backend_plano_de_mix.Models
{
    public class ResetPassword
    {
        public string Email { get; set; }
        public string NewPassword { get; set; }
        public string Token { get; set; } // Adicione o token aqui
    }
}
