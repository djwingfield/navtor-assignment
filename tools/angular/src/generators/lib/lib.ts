import { formatFiles, Tree } from '@nx/devkit';
import { libraryGenerator } from '@nx/angular/generators';
import { LibGeneratorSchema } from './schema';

export async function libGenerator(
  tree: Tree,
  { scope, name, type }: LibGeneratorSchema
) {
  const path = [scope, name, type].filter((s) => !!s).join('/');
  const libName = ['lib', scope, name, type].join('-');
  await libraryGenerator(tree, {
    directory: `libs/${path}`,
    name: libName,
    importPath: `@navtor-assignment/${path}`,
    standalone: true,
    tags: `type:${type}`,
  });
  await formatFiles(tree);
}

export default libGenerator;
