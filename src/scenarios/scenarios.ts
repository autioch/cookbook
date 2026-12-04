// /scenariusze/: add and remove scenario cards, keep every word in this browser, and hand the
// answers over as a text file — downloaded, or sent through the phone's share sheet where it takes
// files. Without this script the page explains itself and keeps nothing.
import { FIELDS, STORAGE_KEY, type FieldId } from './fields.ts';
import { emptyScenario, fileName, parseScenarios, scenariosText, type Scenario } from './text.ts';

/** The byte-order mark: old Windows Notepad then reads the Polish letters right. */
const BOM = String.fromCharCode(0xfeff);

function load(): Scenario[] {
  try {
    return parseScenarios(localStorage.getItem(STORAGE_KEY));
  } catch {
    return [];
  }
}

function save(scenarios: readonly Scenario[]): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(scenarios));
  } catch {
    // Storage off (private mode): the page still works, it just won't remember.
  }
}

function isFieldId(name: string): name is FieldId {
  return FIELDS.some((field) => field.id === name);
}

function run(
  root: HTMLElement,
  list: HTMLOListElement,
  template: HTMLTemplateElement,
  status: HTMLElement,
): void {
  let scenarios = load();
  if (scenarios.length === 0) {
    scenarios = [emptyScenario()];
  }

  function card(scenario: Scenario, index: number): HTMLLIElement {
    const fragment = template.content.cloneNode(true) as DocumentFragment;
    const item = fragment.querySelector('li');
    if (!item) {
      throw new Error('scenario template has no <li>');
    }
    const legend = item.querySelector('legend');
    if (legend) {
      legend.textContent = `Scenariusz ${index + 1}`;
    }
    for (const input of item.querySelectorAll<HTMLInputElement | HTMLTextAreaElement>(
      'input, textarea',
    )) {
      if (isFieldId(input.name)) {
        input.value = scenario[input.name];
      }
    }
    return item;
  }

  function render(): void {
    list.replaceChildren(...scenarios.map(card));
  }

  function indexOf(element: Element): number {
    const item = element.closest('li');
    return item ? [...list.children].indexOf(item) : -1;
  }

  list.addEventListener('input', (event) => {
    const target = event.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) {
      return;
    }
    const scenario = scenarios[indexOf(target)];
    if (scenario && isFieldId(target.name)) {
      scenario[target.name] = target.value;
      save(scenarios);
    }
  });

  list.addEventListener('click', (event) => {
    const button = event.target instanceof Element ? event.target.closest('button') : null;
    if (!button?.classList.contains('scenario__remove')) {
      return;
    }
    const index = indexOf(button);
    if (index < 0 || !window.confirm(`Usunąć scenariusz ${index + 1}? Tego nie da się cofnąć.`)) {
      return;
    }
    scenarios.splice(index, 1);
    if (scenarios.length === 0) {
      scenarios.push(emptyScenario());
    }
    save(scenarios);
    render();
    status.textContent = `Usunięto scenariusz ${index + 1}.`;
    root.querySelector<HTMLButtonElement>('.scenarios__add')?.focus();
  });

  root.querySelector('.scenarios__add')?.addEventListener('click', () => {
    scenarios.push(emptyScenario());
    save(scenarios);
    render();
    status.textContent = `Dodano scenariusz ${scenarios.length}.`;
    list.lastElementChild?.querySelector<HTMLInputElement>('input')?.focus();
  });

  function file(): File {
    const now = new Date();
    return new File([BOM + scenariosText(scenarios, now)], fileName(now), {
      type: 'text/plain;charset=utf-8',
    });
  }

  root.querySelector('.scenarios__download')?.addEventListener('click', () => {
    const blob = file();
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = blob.name;
    document.body.append(link);
    link.click();
    link.remove();
    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 1000);
    status.textContent = `Plik „${blob.name}” jest w Pobranych. Wyślij go Kubie jako załącznik.`;
  });

  const share = root.querySelector<HTMLButtonElement>('.scenarios__share');
  if (share && navigator.canShare?.({ files: [file()] })) {
    share.hidden = false;
    share.addEventListener('click', () => {
      navigator.share({ files: [file()], title: 'Nasza kuchnia: scenariusze' }).then(
        () => {
          status.textContent = 'Wysłane. Dziękuję!';
        },
        (error: unknown) => {
          if (!(error instanceof DOMException && error.name === 'AbortError')) {
            status.textContent = 'Nie udało się wysłać. Użyj „Pobierz plik”.';
          }
        },
      );
    });
  }

  root.querySelector('.scenarios__reset')?.addEventListener('click', () => {
    if (window.confirm('Wyczyścić wszystkie scenariusze? Tego nie da się cofnąć.')) {
      scenarios = [emptyScenario()];
      save(scenarios);
      render();
      status.textContent = 'Wyczyszczone.';
    }
  });

  render();
  for (const element of root.querySelectorAll<HTMLElement>('.scenarios__js')) {
    element.hidden = false;
  }
  root.querySelector('.scenarios__nojs')?.remove();
}

const root = document.querySelector<HTMLElement>('.scenarios');
const list = root?.querySelector<HTMLOListElement>('.scenarios__list');
const template = root?.querySelector<HTMLTemplateElement>('.scenarios__template');
const status = root?.querySelector<HTMLElement>('.scenarios__status');

if (root && list && template && status) {
  run(root, list, template, status);
}
