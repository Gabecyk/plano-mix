using System;
using System.Collections.Generic;
using System.Linq;
using System.Threading.Tasks;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;
using backend_plano_de_mix.Models;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Text;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;

namespace backend_plano_de_mix.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class LoginController : ControllerBase
    {
        private readonly PlanoDeMixContext _context;
        private readonly IConfiguration _configuration;
        private readonly ILogger<LoginController> _logger;

        public LoginController(PlanoDeMixContext context, IConfiguration configuration, ILogger<LoginController> logger)
        {
            _context = context;
            _configuration = configuration;
            _logger = logger;
        }

        [HttpPost("login")]
        public async Task<ActionResult<string>> Login([FromBody] Usuario loginDto)
        {
            try
            {
                if (loginDto == null || string.IsNullOrEmpty(loginDto.Login) || string.IsNullOrEmpty(loginDto.Senha))
                {
                    _logger.LogWarning("Login ou senha ausentes.");
                    return BadRequest("Login e senha são obrigatórios.");
                }

                var usuario = await _context.Usuarios
                    .FirstOrDefaultAsync(u => u.Login == loginDto.Login && u.Senha == loginDto.Senha);

                if (usuario == null)
                {
                    _logger.LogWarning("Usuário não encontrado ou credenciais inválidas para login: {Login}", loginDto.Login);
                    return Unauthorized("Credenciais inválidas.");
                }

                var key = _configuration["Jwt:Key"];
                if (string.IsNullOrEmpty(key))
                {
                    _logger.LogError("Chave JWT ausente na configuração.");
                    return StatusCode(StatusCodes.Status500InternalServerError, "Erro interno: chave de autenticação ausente.");
                }

                var tokenHandler = new JwtSecurityTokenHandler();
                var tokenDescriptor = new SecurityTokenDescriptor
                {
                    Subject = new ClaimsIdentity(new Claim[]
                    {
                        new Claim("Login", usuario.Login),
                        new Claim("ID_Usuario", usuario.ID_Usuario.ToString()),
                        new Claim("Nome", usuario.Nome ?? string.Empty),
                        new Claim("Tipo", usuario.Tipo.ToString()),
                        new Claim("Email", usuario.Email ?? string.Empty)
                    }),
                    Expires = DateTime.UtcNow.AddDays(7),
                    SigningCredentials = new SigningCredentials(new SymmetricSecurityKey(Encoding.ASCII.GetBytes(key)), SecurityAlgorithms.HmacSha256Signature)
                };

                var token = tokenHandler.CreateToken(tokenDescriptor);
                var tokenString = tokenHandler.WriteToken(token);

                _logger.LogInformation("Token gerado com sucesso para o usuário: {Login}", usuario.Login);

                return Ok(tokenString);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Erro ao processar a solicitação de login para {Login}", loginDto?.Login);
                return StatusCode(StatusCodes.Status500InternalServerError, "Erro interno do servidor.");
            }
        }
    }
}