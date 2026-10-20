# No Swipe Overview

GNOME Shell extension que bloquea el gesto de swipe que abre el overview.

Compatible con **GNOME 48, 49, 50 y 51**.

Diseñado para usarse con **ArcMenu** u otro lanzador de apps, evitando que el swipe accidental active el overview.

## Instalación

```bash
git clone https://github.com/taddheotorres/no-swipe-overview.git
cp -r no-swipe-overview ~/.local/share/gnome-shell/extensions/no-swipe-overview@thiz
```

Luego cierra sesión y vuelve a entrar, y activa la extensión desde **Extension Manager** o con:

```bash
gnome-extensions enable no-swipe-overview@thiz
```

En sesiones X11 de GNOME 48 también puedes reiniciar el shell con Alt+F2, `r`, Enter. Desde GNOME 49 la sesión es solo Wayland y ese atajo ya no existe.
