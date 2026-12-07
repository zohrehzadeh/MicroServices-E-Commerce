using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace MyShop.Modules.Basket.Data.Migrations
{
    /// <inheritdoc />
    public partial class InitialBasket : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.EnsureSchema(
                name: "basket");

            migrationBuilder.RenameTable(
                name: "ShoppingCarts",
                newName: "ShoppingCarts",
                newSchema: "basket");

            migrationBuilder.RenameTable(
                name: "CartItems",
                newName: "CartItems",
                newSchema: "basket");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.RenameTable(
                name: "ShoppingCarts",
                newName: "ShoppingCarts",
                newSchema: "dbo");

            migrationBuilder.RenameTable(
                name: "CartItems",
                newName: "CartItems",
                newSchema: "dbo");
        }
    }
}
