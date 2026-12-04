const partDescriptions = {
  engine: 'Двигатель приводит в движение альтернатор. Для подбора важны режим работы и ожидаемая нагрузка.',
  alternator: 'Альтернатор преобразует вращение в электричество. При подборе учитывают напряжение, число фаз и характер нагрузки.',
  panel: 'Панель показывает рабочие параметры и предупреждения. Возможность автоматического запуска зависит от комплектации.',
  housing: 'Кожух закрывает узлы установки. Требования к шуму, вентиляции и месту монтажа уточняют для конкретного объекта.'
};

const parts = document.querySelectorAll('[data-part]');
const detail = document.querySelector('.part-detail');

for (const part of parts) {
  part.addEventListener('click', () => {
    for (const button of parts) {
      button.setAttribute('aria-pressed', String(button.dataset.part === part.dataset.part));
    }
    detail.textContent = partDescriptions[part.dataset.part];
  });
}
