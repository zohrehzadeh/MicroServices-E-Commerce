namespace MyShop.Shared.Email
{
    public sealed class EmailOptions
    {
        public const string SectionName = "Email";

        public string SmtpHost { get; set; } = "";
        public int SmtpPort { get; set; } = 587;
        public string? SmtpUserName { get; set; }
        public string? SmtpPassword { get; set; }
        public string FromAddress { get; set; } = "no-reply@myshop.local";
        public string FromName { get; set; } = "My Shop";
    }
}
