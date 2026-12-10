const { test, expect } = require('@playwright/test');

test.use({
  launchOptions: {
    slowMo: 500 // Un poco más rápido que 1000 para no hacer el video eterno
  }
});

test.describe('Pruebas Automatizadas - ClicBank', () => {
    
    test('Flujo: Login y Préstamo APROBADO', async ({ page }) => {
        await page.goto('http://127.0.0.1:8080'); 
        
        // Simulando digitación humana (delay de 100 milisegundos por letra)
        await page.locator('#user').pressSequentially('Admin1', { delay: 100 });
        await page.locator('#pass').pressSequentially('Empresa1', { delay: 100 });
        await page.click('#btnLogin');
        
        await expect(page.locator('#app-section')).toBeVisible();
        await page.click('text=Registro Cliente');

        await page.locator('#nombre').pressSequentially('Julio Mina', { delay: 100 });
        // El campo de fecha se deja con fill porque los date-pickers no se dejan escribir fácil
        await page.fill('#fechaNacimiento', '1990-01-01'); 
        await page.locator('#profesion').pressSequentially('Ingeniero', { delay: 100 });
        
        await page.locator('#salario1').pressSequentially('4000000', { delay: 100 });
        await page.locator('#salario2').pressSequentially('3500000', { delay: 100 });
        await page.locator('#salario3').pressSequentially('3000000', { delay: 100 }); 
        
        await page.click('#btnGuardar');
        await expect(page.locator('#resultadoPrestamo')).toContainText('APROBADO');
    });

    test('Flujo: Bloqueo por menor de edad', async ({ page }) => {
        await page.goto('http://127.0.0.1:8080');
        
        await page.locator('#user').pressSequentially('Admin1', { delay: 100 });
        await page.locator('#pass').pressSequentially('Empresa1', { delay: 100 });
        await page.click('#btnLogin');
        await page.click('text=Registro Cliente');

        await page.locator('#nombre').pressSequentially('Pedrito', { delay: 100 });
        await page.fill('#fechaNacimiento', '2010-05-05'); 
        
        await expect(page.locator('#msjEdad')).toBeVisible();
        await expect(page.locator('#btnGuardar')).toBeDisabled();
    });

    test('Flujo: Préstamo RECHAZADO por salario bajo', async ({ page }) => {
        await page.goto('http://127.0.0.1:8080');
        
        await page.locator('#user').pressSequentially('Admin1', { delay: 100 });
        await page.locator('#pass').pressSequentially('Empresa1', { delay: 100 });
        await page.click('#btnLogin');
        await page.click('text=Registro Cliente');

        await page.locator('#nombre').pressSequentially('Carlos', { delay: 100 });
        await page.fill('#fechaNacimiento', '1995-05-05');
        await page.locator('#profesion').pressSequentially('Estudiante', { delay: 100 });
        
        await page.locator('#salario1').pressSequentially('1000000', { delay: 100 });
        await page.locator('#salario2').pressSequentially('2000000', { delay: 100 });
        await page.locator('#salario3').pressSequentially('1500000', { delay: 100 }); 
        
        await page.click('#btnGuardar');
        await expect(page.locator('#resultadoPrestamo')).toContainText('RECHAZADO');
    });
});