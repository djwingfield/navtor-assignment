import { formatFiles, Tree } from '@nx/devkit';
import { libraryGenerator } from '@nx/angular/generators';
import { LibGeneratorSchema } from './schema';

export async function libGenerator(
  tree: Tree,
  { scope, name, type }: LibGeneratorSchema
) {
  const path = [scope, name, type].filter((s) => !!s).join('/');
  await libraryGenerator(tree, {
    directory: `libs/${path}`,
    importPath: `@navtor-assignment/${path}`,
    standalone: true,
    tags: `type:${type}`,
  });
  await formatFiles(tree);
}

export default libGenerator;
