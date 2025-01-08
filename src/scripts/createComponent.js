import fs from 'fs';
import path from 'path';
import process from 'process';
import { fileURLToPath } from 'url';
import chalk from 'chalk';

// Zmienne dla ścieżek w module ES6
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Funkcja zamieniająca pierwszą literę na wielką
const capitalizeFirstLetter = str => str.charAt(0).toUpperCase() + str.slice(1);
const isValidComponentName = name => /^[a-zA-Z0-9]+$/.test(name);

// Pobieranie nazwy komponentu
let componentName = process.argv[2];

if (!componentName)
{
  console.error(chalk.red('Podaj nazwę komponentu!'));
  process.exit(1);
}

// Walidacja nazwy komponentu
if (!isValidComponentName(componentName))
{
  console.error(chalk.red('Nazwa komponentu może zawierać tylko litery i cyfry, bez spacji i znaków specjalnych!'));
  process.exit(1);
}

componentName = capitalizeFirstLetter(componentName);

// Tworzenie ścieżki folderu komponentu
const componentDir = path.join(__dirname, '..', 'components', componentName);

// Sprawdzenie istnienia folderu i jego tworzenie
if (!fs.existsSync(componentDir))
  fs.mkdirSync(componentDir, { recursive: true }); // `recursive` zapewnia tworzenie folderu wraz z rodzicami
else
{
  console.error(chalk.red(`Komponent '${componentName}' już istnieje! Przerwano tworzenie.`));
  process.exit(1);
}

// Zawartość pliku komponentu
const componentContent = `export default function ${componentName}()
{
  return <></>;
}
`;

// Zawartość pliku index.jsx
const indexContent = `export { default } from './${componentName}';`;

// Tworzenie pliku .jsx (głównego komponentu)
try
{
  fs.writeFileSync(path.join(componentDir, `${componentName}.jsx`), componentContent);
  console.log(chalk.green(`Plik '${componentName}.jsx' został utworzony.`));
}
catch (error)
{
  console.error(chalk.red('Błąd podczas zapisu pliku komponentu:'), error);
}

// Tworzenie pliku index.jsx
try
{
  fs.writeFileSync(path.join(componentDir, `index.jsx`), indexContent);
  console.log(chalk.green(`Plik 'index.jsx' został utworzony.`));
}
catch (error)
{
  console.error(chalk.red(`Błąd podczas zapisu pliku 'index.jsx':`), error);
}
