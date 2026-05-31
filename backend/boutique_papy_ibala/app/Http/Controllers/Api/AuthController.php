<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\LoginRequest;
use App\Models\Admin;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Hash;

class AuthController extends Controller
{
    public function login(LoginRequest $request): JsonResponse
    {
        $email = $request->string('email')->toString();
        $password = $request->string('password')->toString();
        $admin = Admin::where('email', $email)->first();

        if (! $admin || ! Hash::check($password, $admin->password)) {
            return response()->json([
                'message' => 'Identifiants invalides.',
            ], 422);
        }

        $token = $admin->createToken('admin-dashboard')->plainTextToken;

        return response()->json([
            'message' => 'Connexion reussie.',
            'token' => $token,
            'admin' => $admin,
        ]);
    }

    public function me(): JsonResponse
    {
        return response()->json([
            'admin' => request()->user(),
        ]);
    }

    public function logout(): JsonResponse
    {
        request()->user()?->currentAccessToken()?->delete();

        return response()->json([
            'message' => 'Deconnexion reussie.',
        ]);
    }
}
