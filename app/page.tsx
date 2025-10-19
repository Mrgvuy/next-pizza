import { Container, Filters, ProductGroupList, Title, TopBar } from '@/components/shared';

export default function Home() {
  return (
    <>
      <Container className="mt-10">
        <Title text="Все пиццы" size="xl" className="font-extrabold" />
      </Container>
      <TopBar />
      <Container className="mt-10 pb-14 flex">
        {/* Фильтрация */}
        <div className="flex gap-[80px]">
          <div className="w-[250px]">
            <Filters />
          </div>

          {/* Список товаров */}
          <div className="flex-1">
            <div className="flex flex-col gap-16">
              <ProductGroupList
                title="Пиццы"
                items={[
                  {
                    id: 1,
                    name: 'pizza',
                    price: 122,
                    imageUrl:
                      'https://media.dodostatic.net/image/r:584x584/0198da9ee2dd75038d9b6f7f23810d42.avif',
                    items: [{ price: 500 }],
                  },
                  {
                    id: 2,
                    name: 'pizza',
                    price: 122,
                    imageUrl:
                      'https://media.dodostatic.net/image/r:584x584/0198da9ee2dd75038d9b6f7f23810d42.avif',
                    items: [{ price: 500 }],
                  },
                  {
                    id: 3,
                    name: 'pizza',
                    price: 122,
                    imageUrl:
                      'https://media.dodostatic.net/image/r:584x584/0198da9ee2dd75038d9b6f7f23810d42.avif',
                    items: [{ price: 500 }],
                  },
                  {
                    id: 4,
                    name: 'pizza',
                    price: 122,
                    imageUrl:
                      'https://media.dodostatic.net/image/r:584x584/0198da9ee2dd75038d9b6f7f23810d42.avif',
                    items: [{ price: 500 }],
                  },
                  {
                    id: 5,
                    name: 'pizza',
                    price: 122,
                    imageUrl:
                      'https://media.dodostatic.net/image/r:584x584/0198da9ee2dd75038d9b6f7f23810d42.avif',
                    items: [{ price: 500 }],
                  },
                  {
                    id: 6,
                    name: 'pizza',
                    price: 122,
                    imageUrl:
                      'https://media.dodostatic.net/image/r:584x584/0198da9ee2dd75038d9b6f7f23810d42.avif',
                    items: [{ price: 500 }],
                  },
                ]}
                categoryId={1}
              />
              <ProductGroupList
                title="Комбо"
                items={[
                  {
                    id: 1,
                    name: 'pizza',
                    price: 122,
                    imageUrl:
                      'https://media.dodostatic.net/image/r:584x584/0198da9ee2dd75038d9b6f7f23810d42.avif',
                    items: [{ price: 500 }],
                  },
                  {
                    id: 2,
                    name: 'pizza',
                    price: 122,
                    imageUrl:
                      'https://media.dodostatic.net/image/r:584x584/0198da9ee2dd75038d9b6f7f23810d42.avif',
                    items: [{ price: 500 }],
                  },
                  {
                    id: 3,
                    name: 'pizza',
                    price: 122,
                    imageUrl:
                      'https://media.dodostatic.net/image/r:584x584/0198da9ee2dd75038d9b6f7f23810d42.avif',
                    items: [{ price: 500 }],
                  },
                  {
                    id: 4,
                    name: 'pizza',
                    price: 122,
                    imageUrl:
                      'https://media.dodostatic.net/image/r:584x584/0198da9ee2dd75038d9b6f7f23810d42.avif',
                    items: [{ price: 500 }],
                  },
                  {
                    id: 5,
                    name: 'pizza',
                    price: 122,
                    imageUrl:
                      'https://media.dodostatic.net/image/r:584x584/0198da9ee2dd75038d9b6f7f23810d42.avif',
                    items: [{ price: 500 }],
                  },
                  {
                    id: 6,
                    name: 'pizza',
                    price: 122,
                    imageUrl:
                      'https://media.dodostatic.net/image/r:584x584/0198da9ee2dd75038d9b6f7f23810d42.avif',
                    items: [{ price: 500 }],
                  },
                ]}
                categoryId={2}
              />
              <ProductGroupList
                title="Закуски"
                items={[
                  {
                    id: 1,
                    name: 'pizza',
                    price: 122,
                    imageUrl:
                      'https://media.dodostatic.net/image/r:584x584/0198da9ee2dd75038d9b6f7f23810d42.avif',
                    items: [{ price: 500 }],
                  },
                  {
                    id: 2,
                    name: 'pizza',
                    price: 122,
                    imageUrl:
                      'https://media.dodostatic.net/image/r:584x584/0198da9ee2dd75038d9b6f7f23810d42.avif',
                    items: [{ price: 500 }],
                  },
                  {
                    id: 3,
                    name: 'pizza',
                    price: 122,
                    imageUrl:
                      'https://media.dodostatic.net/image/r:584x584/0198da9ee2dd75038d9b6f7f23810d42.avif',
                    items: [{ price: 500 }],
                  },
                  {
                    id: 4,
                    name: 'pizza',
                    price: 122,
                    imageUrl:
                      'https://media.dodostatic.net/image/r:584x584/0198da9ee2dd75038d9b6f7f23810d42.avif',
                    items: [{ price: 500 }],
                  },
                  {
                    id: 5,
                    name: 'pizza',
                    price: 122,
                    imageUrl:
                      'https://media.dodostatic.net/image/r:584x584/0198da9ee2dd75038d9b6f7f23810d42.avif',
                    items: [{ price: 500 }],
                  },
                  {
                    id: 6,
                    name: 'pizza',
                    price: 122,
                    imageUrl:
                      'https://media.dodostatic.net/image/r:584x584/0198da9ee2dd75038d9b6f7f23810d42.avif',
                    items: [{ price: 500 }],
                  },
                ]}
                categoryId={3}
              />
            </div>
          </div>
        </div>
      </Container>
    </>
  );
}
