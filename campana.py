"""Contenido breve que se rota en los retos semanales de JaguarVerde."""

from datetime import date


FACULTADES = (
    "UAM College",
    "Facultad de Odontología",
    "Facultad de Ciencias Médicas",
    "Facultad de Marketing, Diseño y Ciencias de la Comunicación",
    "Facultad de Ciencias Administrativas y Económicas",
    "Facultad de Ingeniería y Arquitectura",
    "Facultad de Ciencias Jurídicas, Humanidades y Relaciones Internacionales",
)

CARRERAS_POR_FACULTAD = {
    "UAM College": (
        "Global Management",
        "Global Finance",
        "Strategic Marketing",
        "International Development",
    ),
    "Facultad de Odontología": (
        "Odontología",
    ),
    "Facultad de Ciencias Médicas": (
        "Medicina",
    ),
    "Facultad de Marketing, Diseño y Ciencias de la Comunicación": (
        "Marketing y Publicidad",
        "Diseño y Comunicación Visual",
        "Comunicación y Relaciones Públicas",
    ),
    "Facultad de Ciencias Administrativas y Económicas": (
        "Administración de Empresas",
        "Contabilidad y Finanzas",
        "Economía Empresarial",
        "Negocios Internacionales",
    ),
    "Facultad de Ingeniería y Arquitectura": (
        "Arquitectura",
        "Ingeniería Civil",
        "Ingeniería Industrial",
        "Ingeniería en Sistemas de Información",
    ),
    "Facultad de Ciencias Jurídicas, Humanidades y Relaciones Internacionales": (
        "Derecho",
        "Diplomacia y Relaciones Internacionales",
    ),
}

RETOS = (
    {
        "tema": "Agua",
        "titulo": "Cuidemos el agua",
        "consejo": "Una fuga pequeña también cuenta. Indica el edificio y el punto exacto para que mantenimiento pueda encontrarla.",
        "preguntas": (
            ("¿Qué haces si un grifo sigue goteando después de cerrarlo?",
             ("Lo reporto con una foto y la ubicación", "Lo dejo para fin de semestre", "Intento desmontarlo"), 0),
            ("¿Qué ubicación ayuda más a encontrar una fuga?",
             ("En el campus", "En un baño", "Baño del primer piso, junto a la entrada"), 2),
            ("¿Qué conviene hacer si el mismo incidente ya está reportado?",
             ("Mandarlo varias veces", "Consultar el estado del reporte existente", "Cambiarle el título y reenviarlo"), 1),
        ),
    },
    {
        "tema": "Energía",
        "titulo": "La energía también se cuida",
        "consejo": "Si ves luces o equipos encendidos en un espacio vacío, anota dónde ocurre y repórtalo; no manipules instalaciones.",
        "preguntas": (
            ("¿Qué situación conviene reportar?",
             ("Luces encendidas en un aula vacía", "Una luz encendida durante una clase", "Un equipo que está siendo utilizado"), 0),
            ("¿Qué información ayuda a ubicar el desperdicio?",
             ("Solo el nombre del edificio", "Edificio, piso y aula si se conocen", "Una opinión sobre el consumo"), 1),
            ("¿Qué debes hacer si el interruptor parece dañado?",
             ("Abrirlo para revisarlo", "Avisar con la ubicación", "Seguir probándolo muchas veces"), 1),
        ),
    },
    {
        "tema": "Residuos",
        "titulo": "Cada residuo en su lugar",
        "consejo": "Un contenedor lleno o residuos acumulados pueden reportarse con una ubicación concreta y una foto segura.",
        "preguntas": (
            ("¿Qué haces si un contenedor está desbordado?",
             ("Lo reporto e indico el punto", "Dejo la bolsa al lado", "Muevo los residuos a otro contenedor al azar"), 0),
            ("¿Qué dato facilita la atención?",
             ("El color del edificio", "La ubicación y el tipo de problema", "Cuántas personas pasaron"), 1),
            ("¿Qué haces si hay objetos peligrosos entre los residuos?",
             ("No los manipulo y aviso del lugar", "Los recojo sin protección", "Los escondo en otro recipiente"), 0),
        ),
    },
)


def obtener_reto_actual(hoy=None):
    """Rota un reto por semana ISO y devuelve un identificador único semanal."""
    hoy = hoy or date.today()
    anio, semana, _dia = hoy.isocalendar()
    indice = (semana - 1) % len(RETOS)
    reto = RETOS[indice].copy()
    reto["id"] = f"{anio}-S{semana:02d}"
    reto["semana"] = semana
    reto["periodo"] = f"Semana {semana} de {anio}"
    return reto


PREGUNTAS_ECOLOGICAS = (
    ("¿Cuál es la forma más efectiva de reducir residuos plásticos en el campus?",
     ("Usar termo y envases reutilizables", "Quemar las botellas vacías", "Lavar bolsas desechables una vez y tirarlas"), 0),
    ("¿Qué indica principalmente un grifo que gotea de forma constante?",
     ("Que el agua tiene más presión", "Una fuga que puede desperdiciar decenas de litros al día", "Que el filtro está limpio"), 1),
    ("¿Por qué conviene preferir árboles nativos al reforestar un campus?",
     ("Consumen más agua que los exóticos", "Resisten mejor el clima local y alimentan fauna de la región", "No producen sombra"), 1),
    ("¿Qué ocurre con el reciclaje si mezclamos restos de comida con papel limpio?",
     ("El papel se contamina y pierde valor para reciclarse", "Se recicla más rápido", "No afecta en nada"), 0),
    ("¿Cuál de estos aparatos sigue consumiendo energía si queda encendido sin uso en un aula?",
     ("Un pizarrón acrílico", "Un proyector o computadora sin suspensión", "Una silla metálica"), 1),
    ("¿Qué representa la huella hídrica de una prenda o alimento?",
     ("El peso del producto mojado", "El total de agua dulce usada directa e indirectamente para producirlo", "La lluvia que cae en el campus"), 1),
    ("¿Por qué los vasos desechables de cartón para café suelen ser difíciles de reciclar?",
     ("Porque tienen una película plástica interior impermeable", "Porque son demasiado pesados", "Porque están hechos de vidrio"), 0),
    ("¿Qué ayuda a reducir el efecto de isla de calor en espacios universitarios?",
     ("Cubrir todo el suelo con asfalto oscuro", "Conservar áreas verdes y árboles con sombra", "Dejar luces exteriores encendidas de día"), 1),
    ("¿Qué se debe hacer ante un contenedor de reciclaje desbordado?",
     ("Dejar bolsas sueltas en el suelo", "Reportar el punto o buscar otro contenedor disponible", "Mezclarlo con residuos sanitarios"), 1),
    ("¿Cuál es un beneficio directo de aprovechar la luz natural en las aulas?",
     ("Aumenta el consumo eléctrico", "Reduce el uso de luminarias durante el día", "Daña los equipos de cómputo"), 1),
    ("¿Qué material puede reciclarse casi indefinidamente ahorrando hasta 95% de energía?",
     ("Aluminio de latas", "Unicel o poliestireno sucio", "Papel carbón"), 0),
    ("¿Qué pasa con una botella PET abandonada en el ambiente?",
     ("Se convierte en abono en un mes", "Se fragmenta en microplásticos durante cientos de años", "Se evapora con el sol"), 1),
    ("¿Qué hábito digital también ayuda a ahorrar energía?",
     ("Dejar copias duplicadas innecesarias en la nube", "Eliminar archivos duplicados y correos spam acumulados", "Subir el brillo de la pantalla al 100% siempre"), 1),
    ("¿Qué debes hacer si detectas una luminaria encendida en un salón vacío?",
     ("Apagarla si el interruptor es accesible y seguro, o avisar", "Ignorarla todo el semestre", "Desarmar la lámpara"), 0),
    ("¿Cuál es el orden ideal de las 3R ambientales?",
     ("Reciclar, Tirar, Comprar", "Reducir, Reutilizar, Reciclar", "Reemplazar, Romper, Recoger"), 1),
)


def obtener_mini_reto_diario(hoy=None):
    """Selecciona 5 preguntas ecológicas que rotan diariamente."""
    hoy = hoy or date.today()
    total = len(PREGUNTAS_ECOLOGICAS)
    inicio = (hoy.toordinal() * 5) % total
    preguntas = tuple(PREGUNTAS_ECOLOGICAS[(inicio + i) % total] for i in range(5))
    return {
        "id": f"DIARIO-{hoy.isoformat()}",
        "fecha": hoy.isoformat(),
        "preguntas": preguntas,
    }
