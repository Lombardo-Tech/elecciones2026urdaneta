# Conteo de Actas Urdaneta

Abra http://localhost/elecciones2026urdaneta/ con WampServer iniciado. La aplicación está configurada para el proyecto independiente [elecciones2026urdaneta](https://console.firebase.google.com/project/elecciones2026urdaneta/overview).

## Acceso del equipo

1. Desde **Configuración → Usuarios**, un administrador crea la cuenta y elige su rol. Firebase envía un enlace de restablecimiento para que la persona defina su contraseña.
2. El rol de cada cuenta se guarda en `usuarios/<UID>`. Un administrador puede cambiar el rol de otras cuentas y reenviar el enlace desde la lista.
3. El equipo entra con correo y contraseña. Si alguien necesita establecer una contraseña, un administrador puede reenviar el enlace desde **Usuarios**.
4. Si la base está vacía, seleccione **Cargar datos de Urdaneta**. Los datos iniciales incluyen contactos de delegados.

## Reglas y pruebas

Para publicar cambios en las reglas, ejecute `firebase deploy --only firestore:rules`. El proyecto predeterminado está en `.firebaserc`.

Para verificar la sincronización, abra dos navegadores con cuentas autorizadas y guarde un acta de prueba. En el segundo navegador revise el acta, el resumen y el CSV. Desconecte el primer navegador, guarde otra acta, reconéctelo y compruebe que la cola se vacía. Si ambos cambian la misma acta durante una desconexión, se mostrará una decisión de conflicto.

Con la configuración de Firebase vacía, la página guarda los cambios en el navegador. El ejemplo del resumen de ese modo permite explorar con datos ficticios.

Las actas pendientes de Firebase se conservan en el navegador por proyecto y usuario. El modo local muestra un botón para incorporar actas locales cuando se abre ese mismo navegador con Firebase configurado.
