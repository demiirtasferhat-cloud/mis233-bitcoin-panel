import { PanelPlugin } from '@grafana/data';
import { SimpleOptions } from './types';
import { SimplePanel } from './components/SimplePanel';

export const plugin = new PanelPlugin<SimpleOptions>(SimplePanel).setPanelOptions((builder) => {
  return builder
    .addTextInput({
      path: 'text',
      name: 'Panel Başlığı',
      description: 'Panel üzerinde görünecek ana metin',
      defaultValue: 'Merhaba Grafana!',
    })
    // BONUS 1 & 2: Renk ve Boyut Ayarları
    .addColorPicker({
      path: 'backgroundColor',
      name: 'Arka Plan Rengi',
      description: 'Panelin arka plan rengini belirler',
      defaultValue: '#000000',
    })
    .addNumberInput({
      path: 'fontSize',
      name: 'Yazı Boyutu',
      description: 'Metnin piksel cinsinden boyutu',
      defaultValue: 20,
    })
    // BONUS: REST API URL Girişi
    // Bu alan sayesinde dış dünyadan veri çekebileceğiz
    .addTextInput({
      path: 'apiUrl',
      name: 'REST API URL',
      description: 'Dışarıdan veri çekilecek adres (Örn: https://api.coindesk.com/v1/bpi/currentprice.json)',
      defaultValue: '',
    })
    .addBooleanSwitch({
      path: 'showSeriesCount',
      name: 'Seri Sayısını Göster',
      defaultValue: false,
    })
    .addRadio({
      path: 'seriesCountSize',
      defaultValue: 'sm',
      name: 'Seri Sayacı Boyutu',
      settings: {
        options: [
          { value: 'sm', label: 'Küçük' },
          { value: 'md', label: 'Orta' },
          { value: 'lg', label: 'Büyük' },
        ],
      },
      showIf: (config) => config.showSeriesCount,
    });
});
