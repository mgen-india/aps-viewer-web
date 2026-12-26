import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ShareDialog } from './share-dialog';

describe('ShareDialog', () => {
  let component: ShareDialog;
  let fixture: ComponentFixture<ShareDialog>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ShareDialog],
    }).compileComponents();

    fixture = TestBed.createComponent(ShareDialog);
    component = fixture.componentInstance;
    component.file = { project_id: 'p', content_id: 'c', name: 'f.rvt' } as any;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
