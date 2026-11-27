import { test, expect } from '@playwright/test';
//esto es typescript
test("TC01 -LOGIN camino feliz",async({page})=>{
    //abrir pagina
    await page.goto("https://practicesoftwaretesting.com/");
    //validar titulo (espero que tenga un titulo)
    await expect(page).toHaveTitle("Practice Software Testing - Toolshop - v5.0");
    //automatizar el inicio de sesion   
    await page.getByTestId("nav-sign-in").click();
    //ingresar usuario y password 
    await page.getByTestId("email").fill("customer@practicesoftwaretesting.com");
    await page.getByTestId("password").fill("welcome01");
    //y click
    await page.getByTestId("login-submit").click();
    //confirmar que sea mi pagina correcta
    await expect(page.getByTestId("page-title")).toContainText("My account");
   //entrar al inicio
    await page.getByTestId("nav-home").click();
   
    //obtener la lista al dar click en inicio
    const itemsAntes = page.getByTestId("product-name");
    await expect(itemsAntes.first()).not.toHaveText('');
    const primerTextoInicial = await itemsAntes.first().innerText();
    console.log(primerTextoInicial);
     //ordenar ascendentemente
    await page.getByTestId("sort").selectOption({label:"Name (A - Z)"});

});


