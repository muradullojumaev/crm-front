getRepository(User::class)->find($id);
if (!$user) {
return new JsonResponse(['message' => 'User not found'], 404);
}

/** @var UploadedFile|null $avatarFile */
$avatarFile = $request->files->get('avatar');
if ($avatarFile) {
$uploadDir = $this->getParameter('kernel.project_dir') . '/public/uploads/avatars';
if (!is_dir($uploadDir)) {
mkdir($uploadDir, 0775, true);
}

$ext = pathinfo($avatarFile->getClientOriginalName(), PATHINFO_EXTENSION) ?: 'png';
$fileName = uniqid('avatar_') . '.' . $ext;
$avatarFile->move($uploadDir, $fileName);

$user->setAvatar('/uploads/avatars/' . $fileName);
$entityManager->flush();
}

return new JsonResponse([
'id' => $user->getId(),
'avatar' => $user->getAvatar(),
]);
}
}