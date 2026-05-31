<?php

namespace Database\Seeders;

use App\Models\Category;
use App\Models\Product;
use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    use WithoutModelEvents;

    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call(AdminSeeder::class);

        $categories = collect([
            'Costumes',
            'Vestes',
            'Chemises',
            'Accessoires',
        ])->mapWithKeys(function ($name) {
            $category = Category::updateOrCreate(['nom' => $name]);

            return [$name => $category->id];
        });

        $products = [
            [
                'nom' => 'Costume Signature Noir',
                'description' => 'Un costume structure pour les grands rendez-vous, avec une coupe nette, un tombe elegant et une presence inspiree des maisons premium.',
                'prix' => 189.99,
                'image' => 'https://images.unsplash.com/photo-1593032465171-8bd5f3c8db3c?auto=format&fit=crop&w=900&q=80',
                'categorie' => 'Costumes',
                'category_id' => $categories['Costumes'],
            ],
            [
                'nom' => 'Veste Heritage Sable',
                'description' => 'Une veste chic au ton sable, parfaite pour composer une silhouette contemporaine et lumineuse du bureau jusqu aux sorties du week-end.',
                'prix' => 124.50,
                'image' => 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80',
                'categorie' => 'Vestes',
                'category_id' => $categories['Vestes'],
            ],
            [
                'nom' => 'Chemise Atelier Blanche',
                'description' => 'Une chemise blanche premium a la finition propre, facile a porter seule ou sous un blazer pour une allure sobre et tres elegante.',
                'prix' => 49.90,
                'image' => 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?auto=format&fit=crop&w=900&q=80',
                'categorie' => 'Chemises',
                'category_id' => $categories['Chemises'],
            ],
            [
                'nom' => 'Ceinture Orfievre',
                'description' => 'Une ceinture minimaliste avec boucle doree mate, pensee pour ajouter une finition luxueuse sans surcharger la tenue.',
                'prix' => 34.90,
                'image' => 'https://images.unsplash.com/photo-1624222247344-550fb60583dc?auto=format&fit=crop&w=900&q=80',
                'categorie' => 'Accessoires',
                'category_id' => $categories['Accessoires'],
            ],
            [
                'nom' => 'Ensemble Prestige Marine',
                'description' => 'Un ensemble raffine en bleu marine profond qui mise sur les details de coupe et la qualite textile pour marquer les occasions importantes.',
                'prix' => 210.00,
                'image' => 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?auto=format&fit=crop&w=900&q=80',
                'categorie' => 'Costumes',
                'category_id' => $categories['Costumes'],
            ],
            [
                'nom' => 'Surchemise Urbane',
                'description' => 'Une piece polyvalente et moderne, ideale pour les superpositions legeres et un style habille decontracte tres actuel.',
                'prix' => 69.99,
                'image' => 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=900&q=80',
                'categorie' => 'Vestes',
                'category_id' => $categories['Vestes'],
            ],
        ];

        foreach ($products as $productData) {
            Product::updateOrCreate(
                ['nom' => $productData['nom']],
                $productData
            );
        }
    }
}
