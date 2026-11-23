<?php
/**
 * EDUCARESPONDE - CONFIGURADOR AUTOMATICO DE COLEGIO, COHORTES Y ROLES EN MOODLE
 * Usa la API oficial de Moodle CLI para crear:
 *  - Categoria aislada del colegio de prueba: "Colegio San Andres (RBD 12345)"
 *  - 3 Cohortes por rol (DIRECTIVOS, PROFESORES, ALUMNOS_8A)
 *  - Curso escolar "Ciencias Naturales 8A - Cambio Climatico" (ejemplo de la transcripcion)
 *  - 3 Usuarios de prueba (directivo@sanandres.cl, profe@sanandres.cl, alumno@sanandres.cl)
 *    todos con la clave: Educa2026!
 *  - Matriculaciones separadas: cada correo ve UNICAMENTE los cursos de su rol y colegio.
 */

define('CLI_SCRIPT', true);

$moodleConfig = 'C:\\laragon\\www\\moodle\\config.php';
if (!file_exists($moodleConfig)) {
    fwrite(STDERR, "[ERROR] No se encontro $moodleConfig\n");
    exit(1);
}

require_once($moodleConfig);
require_once($CFG->dirroot . '/user/lib.php');
require_once($CFG->dirroot . '/course/lib.php');
require_once($CFG->dirroot . '/cohort/lib.php');
require_once($CFG->libdir . '/enrollib.php');

// 1. Configurar acceso unico inteligente (estilo USACH: 1 solo login por correo/usuario)
set_config('forcelogin', 1);
set_config('authloginviaemail', 1);
set_config('guestloginbutton', 0);
set_config('defaulthomepage', 1); // 1 = Area personal (solo muestra los cursos inscritos del usuario)
echo "[OK] Login unico por correo y aislamiento en Area Personal configurados.\n";

// 2. Crear o recuperar la categoria del Colegio San Andres (RBD 12345)
$catIdNumber = 'RBD-12345';
$schoolCat = $DB->get_record('course_categories', ['idnumber' => $catIdNumber]);
if (!$schoolCat) {
    $catData = new stdClass();
    $catData->name = 'Colegio San Andrés (RBD 12345) — Aula Escolar';
    $catData->idnumber = $catIdNumber;
    $catData->description = '<p>Espacio escolar privado del Colegio San Andrés (RBD 12345). Solo visible para profesores y estudiantes matriculados de este establecimiento.</p>';
    $catData->descriptionformat = FORMAT_HTML;
    $catData->parent = 0;
    $catData->visible = 1;
    $createdCat = core_course_category::create($catData);
    $schoolCat = $DB->get_record('course_categories', ['id' => $createdCat->id], '*', MUST_EXIST);
    echo "[OK] Categoria creada: {$schoolCat->name}\n";
} else {
    echo "[OK] Categoria existente: {$schoolCat->name}\n";
}

// 3. Crear o recuperar el curso escolar "Ciencias Naturales 8°A — Cambio Climático" (de la transcripcion)
$schoolCourseShortname = 'CIENCIAS-8A-12345';
$schoolCourse = $DB->get_record('course', ['shortname' => $schoolCourseShortname]);
if (!$schoolCourse) {
    $cData = new stdClass();
    $cData->fullname = 'Ciencias Naturales 8°A — Cambio Climático (Colegio San Andrés)';
    $cData->shortname = $schoolCourseShortname;
    $cData->idnumber = 'ESC-12345-CN8A';
    $cData->category = $schoolCat->id;
    $cData->format = 'topics';
    $cData->numsections = 2;
    $cData->visible = 1;
    $cData->lang = 'es';
    $cData->summary = '<p>Aula escolar de 8° Básico A (Colegio San Andrés). Aquí encuentras tus clases semanales, presentaciones PPT, guías de trabajo, videos del profesor y evaluaciones asignadas.</p>';
    $cData->summaryformat = FORMAT_HTML;
    $schoolCourse = create_course($cData);
    echo "[OK] Curso escolar creado: {$schoolCourse->fullname}\n";
} else {
    echo "[OK] Curso escolar existente: {$schoolCourse->fullname}\n";
}

// Actualizar la Seccion 1 del curso escolar con la clase semanal de "Cambio Climatico"
$sec1 = $DB->get_record('course_sections', ['course' => $schoolCourse->id, 'section' => 1]);
if ($sec1) {
    $sec1->name = 'Semana 1: Cambio Climático (Clase, PPT, Guía y Evaluación)';
    $sec1->summaryformat = FORMAT_HTML;
    $sec1->summary = '<div style="font-family: system-ui, -apple-system, sans-serif; color: #0f172a; margin: 10px 0;">
  <div style="background: linear-gradient(135deg, #0f172a 0%, #1e293b 100%); color: #ffffff; border-radius: 14px; padding: 22px; margin-bottom: 16px; border-bottom: 4px solid #eab308;">
    <span style="background: #eab308; color: #0f172a; font-size: 11px; font-weight: 800; text-transform: uppercase; padding: 3px 10px; border-radius: 99px;">AULA ESCOLAR 8°A · COLEGIO SAN ANDRÉS</span>
    <h3 style="margin: 10px 0 6px 0; font-size: 22px; font-weight: 800; color: #ffffff;">Unidad: Cambio Climático y Sustentabilidad</h3>
    <p style="margin: 0; font-size: 14px; color: #cbd5e1;">Revisa el video de tu profesora, descarga la presentación PPT y la guía de ejercicios, y completa la evaluación de la semana.</p>
  </div>
  <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 14px;">
    <div style="background: #0f172a; color: #ffffff; border-radius: 12px; padding: 16px;">
      <div style="font-size: 11px; font-weight: 800; color: #facc15; text-transform: uppercase;">▶️ Video de la Clase</div>
      <div style="font-size: 15px; font-weight: 800; margin: 6px 0;">Explicación: Causas y Efectos del Cambio Climático</div>
      <a href="https://www.youtube.com/watch?v=dQw4w9WgXcQ" target="_blank" rel="noopener noreferrer" style="display: inline-block; margin-top: 8px; background: #eab308; color: #0f172a; font-size: 12px; font-weight: 800; text-decoration: none; padding: 7px 14px; border-radius: 8px;">Ver Video (12 min)</a>
    </div>
    <div style="background: #f8fafc; border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px;">
      <div style="font-size: 11px; font-weight: 800; color: #0f172a; text-transform: uppercase;">📄 Material de la Semana</div>
      <ul style="margin: 8px 0 0 0; padding-left: 18px; font-size: 13px; color: #334155; line-height: 1.7;">
        <li><strong>PPT Clase:</strong> Cambio Climático 8°A.pdf</li>
        <li><strong>Guía de Trabajo:</strong> Análisis de Huella de Carbono.pdf</li>
        <li><strong>Evaluación:</strong> Cuestionario Formativo Semana 1</li>
      </ul>
    </div>
  </div>
</div>';
    $DB->update_record('course_sections', $sec1);
    rebuild_course_cache($schoolCourse->id, true);
}

// 4. Crear o recuperar las 3 Cohortes del Colegio San Andres (RBD 12345)
$sysContext = context_system::instance();
function ensure_cohort($idnumber, $name, $description, $contextid) {
    global $DB;
    $cohort = $DB->get_record('cohort', ['idnumber' => $idnumber]);
    if ($cohort) {
        return $cohort->id;
    }
    $c = new stdClass();
    $c->contextid = $contextid;
    $c->name = $name;
    $c->idnumber = $idnumber;
    $c->description = $description;
    $c->descriptionformat = FORMAT_HTML;
    $c->visible = 1;
    return cohort_add_cohort($c);
}

$cohortDirectivos = ensure_cohort('RBD12345_DIRECTIVOS', 'Colegio San Andrés — Directivos y UTP', 'Equipo Directivo y UTP RBD 12345', $sysContext->id);
$cohortProfesores = ensure_cohort('RBD12345_PROFESORES', 'Colegio San Andrés — Profesores', 'Docentes RBD 12345', $sysContext->id);
$cohortAlumnos8A  = ensure_cohort('RBD12345_ALUMNOS_8A', 'Colegio San Andrés — Estudiantes 8°A', 'Estudiantes 8°A RBD 12345', $sysContext->id);
echo "[OK] Cohortes del colegio configuradas.\n";

// 5. Crear o actualizar los 3 Usuarios de Prueba (Todos del Colegio San Andres, clave: Educa2026!)
function ensure_demo_user($username, $email, $firstname, $lastname, $department) {
    global $DB, $CFG;
    $existing = $DB->get_record('user', ['username' => $username, 'deleted' => 0]);
    if ($existing) {
        // Asegurar clave Educa2026! y datos de colegio
        $existing->email = $email;
        $existing->firstname = $firstname;
        $existing->lastname = $lastname;
        $existing->institution = 'Colegio San Andrés (RBD 12345)';
        $existing->department = $department;
        $existing->confirmed = 1;
        $existing->password = hash_internal_user_password('Educa2026!');
        $DB->update_record('user', $existing);
        return $existing->id;
    }
    $u = new stdClass();
    $u->auth = 'manual';
    $u->confirmed = 1;
    $u->mnethostid = $CFG->mnet_localhost_id;
    $u->username = $username;
    $u->password = 'Educa2026!';
    $u->firstname = $firstname;
    $u->lastname = $lastname;
    $u->email = $email;
    $u->institution = 'Colegio San Andrés (RBD 12345)';
    $u->department = $department;
    $u->city = 'Santiago';
    $u->country = 'CL';
    $u->lang = 'es';
    return user_create_user($u, true, false);
}

$uidDirectivo = ensure_demo_user('directivo.sanandres', 'directivo@sanandres.cl', 'Carla', 'Díaz (Jefa UTP)', 'Equipo Directivo / UTP');
$uidProfe     = ensure_demo_user('profe.sanandres',     'profe@sanandres.cl',     'María', 'Pérez (Profesora)', 'Cuerpo Docente');
$uidAlumno    = ensure_demo_user('alumno.sanandres',    'alumno@sanandres.cl',    'Lucas', 'Soto (8°A)', 'Estudiantes 8°A');

cohort_add_member($cohortDirectivos, $uidDirectivo);
cohort_add_member($cohortProfesores, $uidProfe);
cohort_add_member($cohortAlumnos8A,  $uidAlumno);
echo "[OK] 3 cuentas de prueba creadas y asignadas a sus cohortes.\n";

// 6. Obtener IDs de roles nativos de Moodle
$roleStudent = $DB->get_field('role', 'id', ['shortname' => 'student'], MUST_EXIST);
$roleTeacher = $DB->get_field('role', 'id', ['shortname' => 'editingteacher'], MUST_EXIST);
$roleManager = $DB->get_field('role', 'id', ['shortname' => 'manager'], MUST_EXIST);

function enrol_user_in_course($courseid, $userid, $roleid) {
    global $DB;
    if (!$DB->record_exists('course', ['id' => $courseid])) {
        return;
    }
    // Asegurar instancia manual habilitada
    $enrol = $DB->get_record('enrol', ['courseid' => $courseid, 'enrol' => 'manual']);
    if (!$enrol) {
        $plugin = enrol_get_plugin('manual');
        $course = $DB->get_record('course', ['id' => $courseid], '*', MUST_EXIST);
        $enrolid = $plugin->add_default_instance($course);
        $enrol = $DB->get_record('enrol', ['id' => $enrolid], '*', MUST_EXIST);
    }
    $plugin = enrol_get_plugin('manual');
    $plugin->enrol_user($enrol, $userid, $roleid);
}

// --- MATRICULACION POR ROL ---
// A) DIRECTIVO / UTP (directivo@sanandres.cl):
//    Ve SOLO sus cursos de Liderazgo/UTP (ID 3) y Normativa/Dictamenes (ID 4) + rol supervisor en la categoria de su colegio
enrol_user_in_course(3, $uidDirectivo, $roleStudent);
enrol_user_in_course(4, $uidDirectivo, $roleStudent);
$catContext = context_coursecat::instance($schoolCat->id);
role_assign($roleManager, $uidDirectivo, $catContext->id);

// B) PROFESOR (profe@sanandres.cl):
//    - Como ESTUDIANTE en sus capacitaciones CPA: Uso de Syscol (ID 2) e Innovacion STEM/ABP (ID 5)
//    - Como PROFESOR CON PERMISO DE EDICION en su curso escolar: Ciencias Naturales 8°A
enrol_user_in_course(2, $uidProfe, $roleStudent);
enrol_user_in_course(5, $uidProfe, $roleStudent);
enrol_user_in_course($schoolCourse->id, $uidProfe, $roleTeacher);

// C) ESTUDIANTE (alumno@sanandres.cl):
//    - SOLO ve su curso escolar: Ciencias Naturales 8°A (como Estudiante, sin permisos de edicion)
enrol_user_in_course($schoolCourse->id, $uidAlumno, $roleStudent);

// Tambien matriculamos a Angel Eastman (userid=2) como profesor editor en el curso escolar para que pueda verlo
enrol_user_in_course($schoolCourse->id, 2, $roleTeacher);

echo "[OK] Matriculaciones separadas por rol aplicadas correctamente.\n";

// 7. Purgar todas las caches de Moodle
purge_all_caches();
echo "[EXITO] Caches purgadas. Todo listo para probar!\n";
