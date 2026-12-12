// Ícones do desenho "vidro" (traço fino). Nome do tema do GNOME -> arquivo em icons/glass; o que não tem par segue o tema.
import Gio from 'gi://Gio';

const MAP = {
    'go-previous-symbolic': 'back', 'go-home-symbolic': 'home', 'view-app-grid-symbolic': 'grid', 'system-shutdown-symbolic': 'power',
    'audio-volume-low-symbolic': 'volm', 'audio-volume-high-symbolic': 'volp', 'camera-photo-symbolic': 'cam',
    'image-x-generic-symbolic': 'photo', 'media-skip-backward-symbolic': 'prev', 'media-playback-start-symbolic': 'play',
    'media-skip-forward-symbolic': 'next', 'folder-download-symbolic': 'dl', 'preferences-system-notifications-symbolic': 'bell',
    'call-start-symbolic': 'call', 'mail-unread-symbolic': 'chat', 'emblem-system-symbolic': 'set', 'document-send-symbolic': 'file',
    'network-wireless-hotspot-symbolic': 'hotspot', 'phone-symbolic': 'phone', 'view-refresh-symbolic': 'refresh',
    'input-keyboard-symbolic': 'kbd', 'view-grid-symbolic': 'grid', 'video-display-symbolic': 'monitor',
};
const DIR = Gio.File.new_for_uri(import.meta.url).get_parent().get_child('icons').get_child('glass');
const cache = new Map();

export function gi(name) {
    const key = MAP[name];
    if (!key) return new Gio.ThemedIcon({name});
    if (!cache.has(key))
        cache.set(key, new Gio.FileIcon({file: DIR.get_child(`${key}-symbolic.svg`)}));
    return cache.get(key);
}
