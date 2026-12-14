# 5. Twój pierwszy pull request krok po kroku

Oto pełny przepływ pracy, od forka do otwarcia pull requesta. Zamień `OWNER/REPO` na nazwę projektu, a `your-username` na swoją nazwę użytkownika na GitHubie.

## 1. Fork i klonowanie

**Fork** to Twoja własna kopia repozytorium na GitHubie. Wysyłasz zmiany do swojego forka, a następnie prosisz oryginalny projekt (zwany **upstream**) o ich dołączenie.

```bash
gh repo fork OWNER/REPO --clone
cd REPO
git remote -v
# origin    https://github.com/your-username/REPO.git  (Twój fork)
# upstream  https://github.com/OWNER/REPO.git          (oryginał)
```

Bez GitHub CLI: kliknij **Fork** na stronie repozytorium, a następnie:

```bash
git clone https://github.com/your-username/REPO.git
cd REPO
git remote add upstream https://github.com/OWNER/REPO.git
```

> Duże repozytorium? `git clone --filter=blob:none URL` pobiera zawartość plików dopiero wtedy, gdy jest potrzebna, co jest znacznie szybsze.

## 2. Utwórz branch

Nigdy nie pracuj na domyślnym branchu swojego forka. Każdą zmianę zaczynaj od najnowszego kodu z upstream:

```bash
git fetch upstream
git switch -c fix-empty-username upstream/main   # użyj nazwy domyślnego brancha projektu
```

Nazywaj branche od wprowadzanej zmiany, np. `fix-empty-username` albo `docs-install-windows`.

## 3. Zbuduj projekt i uruchom testy przed zmianami

Postępuj zgodnie z plikiem `CONTRIBUTING.md` lub `DEVELOPMENT.md` projektu. [Szybkie starty dla języków](../../languages/README.md) pokazują typowe polecenia. Najpierw uruchom testy na niezmienionym kodzie:

- Jeśli przechodzą, masz działający punkt odniesienia.
- Jeśli niektóre już nie przechodzą, zanotuj które. To nie są Twoje błędy i warto o nich wspomnieć w PR, jeśli mają znaczenie.

## 4. Odtwórz problem

Przed naprawieniem błędu udowodnij na własnej maszynie, że istnieje, korzystając z kroków ze zgłoszenia. Zapisz, co się dzieje i co powinno się dziać zamiast tego. Jeśli nie możesz go odtworzyć, napisz o tym w zgłoszeniu (podając wersję i środowisko), zamiast zgadywać poprawkę.

## 5. Napisz test, który nie przechodzi

Znajdź plik testowy dla kodu, który zmieniasz, i dodaj test pokazujący błąd. Uruchom go i zobacz, jak zawodzi. To potwierdza Tobie i recenzentowi, że test rzeczywiście sprawdza ten błąd.

Nie każda zmiana wymaga testu (na przykład poprawki dokumentacji), ale poprawki błędów prawie zawsze tak. Wiele projektów nie scali poprawki bez testu.

## 6. Wprowadź najmniejszą zmianę, która naprawia problem

- Zmieniaj tylko to, czego wymaga zgłoszenie. Żadnych pobocznych refaktoryzacji, zmian nazw czy formatowania niezwiązanego kodu — utrudniają one przegląd pull requesta.
- Trzymaj się stylu otaczającego kodu, nawet jeśli sam napisałbyś to inaczej.
- Uruchom ponownie test z kroku 5. Teraz powinien przejść.

## 7. Uruchom pełne sprawdzenia lokalnie

Uruchom to, co uruchamia CI projektu, przynajmniej dla obszaru, którego dotknąłeś:

- zestaw testów (lub jego odpowiednią część)
- formatter (np. `prettier`, `black`/`ruff format`, `cargo fmt`, `gofmt`)
- linter (np. `eslint`, `ruff`, `clippy`, `go vet`)
- sprawdzanie typów, jeśli projekt z niego korzysta (`tsc`, `mypy`)

Niektóre projekty wymagają też wpisu w changelogu albo pliku „changeset”. Przewodnik współtworzenia o tym wspomni.

## 8. Commit

```bash
git add path/to/changed/files
git commit
```

Napisz jasną wiadomość. Trzymaj się konwencji projektu (sprawdź `git log --oneline -20`). Typowy układ:

```text
parser: handle empty username in login prompt

An empty username made the prompt loop forever because validation
rejected it without telling the user. Show the validation error and
ask again instead.

Fixes #1234
```

- Pierwsza linia: krótkie podsumowanie, często z prefiksem obszaru lub typem z [Conventional Commits](https://www.conventionalcommits.org), np. `fix:` lub `docs:`.
- Treść: co było nie tak i dlaczego ta zmiana to naprawia.
- `Fixes #1234` automatycznie zamyka zgłoszenie po scaleniu PR.
- Jeśli projekt wymaga podpisu DCO, użyj `git commit -s` (zobacz rozdział 6).

## 9. Wyślij zmiany i otwórz pull request

```bash
git push -u origin fix-empty-username
gh pr create --repo OWNER/REPO --fill   # albo otwórz link wyświetlony przez git w przeglądarce
```

Wypełnij szablon pull requesta, jeśli projekt go ma. Rozdział 7 opisuje, jak wygląda dobry opis. W skrócie: co było nie tak, co zmieniłeś, jak to przetestowałeś i które zgłoszenie naprawia.

## 10. Utrzymuj swój branch na bieżąco

Jeśli branch upstream pójdzie do przodu przed scaleniem Twojego PR i pojawią się konflikty, zaktualizuj swój branch:

```bash
git fetch upstream
git rebase upstream/main
# rozwiąż konflikty, potem: git add <pliki> && git rebase --continue
git push --force-with-lease
```

`--force-with-lease` to bezpieczny sposób aktualizacji przepisanego brancha; odmawia nadpisania commitów, których nie masz lokalnie. Niektóre projekty wolą scalanie `upstream/main` z Twoim branchem zamiast rebase — postępuj zgodnie z ich przewodnikiem.

## Małe poprawki dokumentacji bez Gita

Przy literówce lub zepsutym linku możesz pominąć klonowanie i zrobić to w przeglądarce:

1. Otwórz plik na GitHubie w oryginalnym repozytorium i kliknij ikonę ołówka. Jeśli nie możesz tam wysyłać zmian, GitHub utworzy dla Ciebie forka.
2. Wprowadź zmianę i sprawdź zakładkę Preview.
3. Kliknij „Commit changes…”, wybierz „Create a new branch” i nadaj krótką nazwę, np. `fix-readme-typo`.
4. Kliknij „Propose changes”, potem „Create pull request” i wypełnij szablon.

To sprawdza się tylko przy małych zmianach tekstu. Wszystko, co wymaga budowania lub testów, powinno przejść przez kroki opisane wyżej, abyś mógł uruchomić sprawdzenia przed wysłaniem zmian.

## Lista kontrolna

- [ ] Branch utworzony z najnowszego domyślnego brancha upstream.
- [ ] Testy przeszły przed moją zmianą (albo zanotowałem/zanotowałam istniejące błędy).
- [ ] Odtworzyłem/odtworzyłam błąd i napisałem/napisałam test, który nie przechodził przed poprawką.
- [ ] Diff zawiera tylko zmiany potrzebne do tego zgłoszenia.
- [ ] Testy, formatter i linter przechodzą lokalnie.
- [ ] Wiadomość commita jest zgodna z konwencją projektu i odwołuje się do zgłoszenia.
- [ ] Szablon PR jest wypełniony.

Dalej: [Zasady, które należy sprawdzić przed rozpoczęciem](../06-rules-before-you-start.md)
