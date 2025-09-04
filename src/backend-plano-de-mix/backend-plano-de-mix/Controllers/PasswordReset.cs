using System;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using MailKit.Net.Smtp;
using MimeKit;
using backend_plano_de_mix.Models;
using Microsoft.Extensions.Configuration;
using System.Net.Mail;

namespace backend_plano_de_mix.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class PasswordResetController : ControllerBase
    {
        private readonly PlanoDeMixContext _context;
        private readonly IConfiguration _configuration;

        public PasswordResetController(PlanoDeMixContext context, IConfiguration configuration)
        {
            _context = context;
            _configuration = configuration;
        }

        [HttpPost("request-reset")]
        public async Task<IActionResult> RequestPasswordReset([FromBody] string email)
        {
            var usuario = await _context.Usuarios.FirstOrDefaultAsync(u => u.Email == email);
            if (usuario == null)
            {
                return NotFound("Usuário não encontrado.");
            }

            // Gerar um token de redefinição de senha
            var token = Guid.NewGuid().ToString();
            var resetLink = $"http://localhost:5173/reset-password?token={token}&email={email}";

            // Criar a mensagem de e-mail
            var message = new MimeMessage();
            message.From.Add(new MailboxAddress("Plano de Mix", "planodemix@gmail.com"));
            message.To.Add(new MailboxAddress(usuario.Nome, email));
            message.Subject = "Redefinição de Senha";
            message.Body = new TextPart("html")
            {
                Text = $"Clique no link para redefinir sua senha: <a href='{resetLink}'>Redefinir Senha</a>"
            };

            // Enviar e-mail com MailKit
            using (var client = new MailKit.Net.Smtp.SmtpClient()) // Especificando o namespace completo
            {
                client.Connect("smtp.gmail.com", 587, MailKit.Security.SecureSocketOptions.StartTls);
                client.Authenticate("planodemix@gmail.com", "prpx jhqe vxxr rfpm"); // Use a senha de app se 2FA estiver ativada
                await client.SendAsync(message);
                client.Disconnect(true);
            }

            // Aqui você pode armazenar o token em um banco de dados ou cache para validação futura

            return Ok("Link de redefinição de senha enviado para o seu e-mail.");
        }

        [HttpPost("reset-password")]
        public async Task<IActionResult> ResetPassword([FromBody] ResetPassword resetPasswordDto)
        {
            // Aqui você deve validar o token (se armazenou em um banco de dados ou cache)
            var usuario = await _context.Usuarios.FirstOrDefaultAsync(u => u.Email == resetPasswordDto.Email);
            if (usuario == null)
            {
                return NotFound("Usuário não encontrado.");
            }

            // Atualiza a senha do usuário
            usuario.Senha = resetPasswordDto.NewPassword; // Certifique-se de hashear a senha antes de salvar
            _context.Entry(usuario).State = EntityState.Modified;
            await _context.SaveChangesAsync();

            return Ok("Senha redefinida com sucesso.");
        }
    }
}