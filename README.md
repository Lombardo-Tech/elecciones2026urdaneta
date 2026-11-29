# Conteo de Actas Urdaneta

Abra http://localhost/elecciones2026urdaneta/ con WampServer iniciado. La aplicación está configurada para el proyecto independiente [elecciones2026urdaneta](https://console.firebase.google.com/project/elecciones2026urdaneta/overview).

## Acceso del equipo

Para el primer acceso con el correo propietario del proyecto, abra la aplicación y use **Configurar o recuperar contraseña**. Firebase enviará un enlace para elegirla.

1. En Firebase Authentication, cree las cuentas del equipo con correo y contraseña.
2. En Firestore cree un documento `usuarios/<UID>` por cuenta. Use el UID de Authentication y un campo de texto `rol` con uno de estos valores.
   - `administrador` gestiona la configuración y las juntas, captura actas y puede borrarlas.
   - `digitador` consulta, crea y corrige actas.
   - `lector` consulta los datos.
3. Si la base está vacía, entre como administrador y seleccione **Cargar datos de Urdaneta**. Los datos iniciales incluyen contactos de delegados. Sirva el HTML desde una ubicación de acceso autorizado.

## Reglas y pruebas

Para publicar cambios en las reglas, ejecute `firebase deploy --only firestore:rules`. El proyecto predeterminado está en `.firebaserc`.

Para verificar la sincronización, abra dos navegadores con cuentas autorizadas y guarde un acta de prueba. En el segundo navegador revise el acta, el resumen y el CSV. Desconecte el primer navegador, guarde otra acta, reconéctelo y compruebe que la cola se vacía. Si ambos cambian la misma acta durante una desconexión, se mostrará una decisión de conflicto.

Con la configuración de Firebase vacía, la página guarda los cambios en el navegador. El ejemplo del resumen de ese modo permite explorar con datos ficticios.

Las actas pendientes de Firebase se conservan en el navegador por proyecto y usuario. El modo local muestra un botón para incorporar actas locales cuando se abre ese mismo navegador con Firebase configurado.
