'''Desenvolva um programa que colete dados da altura e o gênero (Masculino ou
Feminino) de 15 pessoas e apresente os seguintes resultados:

- A maior e a menor altura do grupo;
- A média de altura das pessoas do gênero Masculino;
- O número de pessoas do gênero Feminino.'''

alturas = []
masculinos = []
femininos = 0

for i in range(15):
  print(f"\nPessoa {i + 1}")

  altura = float(input("Digite a altura (em metros): "))
  genero = input("Digite o gênero (M/F): ").upper()

  alturas.append(altura)

  if genero == "M":
    masculinos.append(altura)
  elif genero == "F":
    femininos += 1

print(f"Maior altura: {max(alturas):.2f} m")
print(f"Menor altura: {min(alturas):.2f} m")

if len(masculinos) > 0:
  media_masculinos = sum(masculinos) / len(masculinos)
  print(f"Média de altura dos homens: {media_masculinos:.2f} m")
else:
  print("Não foi cadastrada nenhuma pessoa do gênero masculino.")

print(f"Número de pessoas do gênero feminino: {femininos}")